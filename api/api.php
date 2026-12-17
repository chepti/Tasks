<?php
/**
 * Tasks API — GTD-style personal task manager.
 *
 * Auth: every request (except ?action=help) must carry the password,
 *       via header  X-Key: <password>   or query  ?key=<password>.
 * Bodies and responses are JSON. Times are UTC 'YYYY-MM-DD HH:MM:SS' strings.
 *
 * Point an AI agent at  ?action=help  — it returns the full machine-readable
 * contract (fields, enums, examples). Agents should call this HTTP API
 * directly; they never need to drive the web UI.
 *
 * Agent-friendly shortcuts:
 *   - Target a task by title with  {"match":"..."} instead of {"id":N}.
 *   - Set a project by name with   {"project":"..."}  (resolved or created).
 *   - Run many actions in one call with  action=ops  { "ops":[ {...}, ... ] }.
 *   - Get a compact, token-cheap snapshot with  action=state.
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type, X-Key');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit; }

require __DIR__ . '/config.php';

/* ---------- errors as exceptions so batch ops can survive one failure ---------- */
class ApiError extends Exception {
    public $status; public $extra;
    function __construct($msg, $status = 400, $extra = []) {
        parent::__construct($msg); $this->status = $status; $this->extra = $extra;
    }
}
function fail($msg, $code = 400, $extra = []) { throw new ApiError($msg, $code, $extra); }
function out($data) { echo json_encode($data, JSON_UNESCAPED_UNICODE); exit; }

const TASK_FIELDS = ['title','notes','project_id','status','context','energy','size','is_next','due_date','snoozed_until','completed_at','sort_order'];
const PROJECT_FIELDS = ['name','color','notes','status','sort_order','active_days'];
const TRAINING_FIELDS = ['client_id','topic','place','mode','date','time_from','time_to',
    'contact_name','contact_phone','contact_email','contact_role',
    'pay_amount','pay_process','pay_received',
    'people_count','audience','style','ideas','tools','equipment','structure','message',
    'slides_url','recording_url','fu_recording','fu_whatsapp','fu_takeaways','followups','notes','course_id'];

// השתלמות (פתרון למידה) — ישות משותפת שהדרכות מצביעות עליה דרך course_id.
// sessions ו-rubric נשמרים כ-JSON; ראו course_fields ב-help.
const COURSE_FIELDS = ['client_id','name','number','summary','sessions','assignment','rubric',
    'syllabus_url','assignment_url','meet_url','classroom_url','group_url','whatsapp_url','status_url','status_view_url','welcome','notes','status',
    'audience','equipment','people_count','place','contact_name','contact_role','contact_phone','contact_email'];
const COURSE_JSON_FIELDS = ['sessions','rubric'];
// הגדרות כלליות שמותר לכתוב דרך setting_set (לא סודות — אלה נשארים ב-config.php)
const SETTING_KEYS = ['welcome_signature'];

const ENUMS = [
    'status'  => ['draft','inbox','next','waiting','someday','never','done','dropped'],
    'context' => ['home','out','computer','phone','errand',''],
    'energy'  => ['low','medium','high',''],
    'size'    => ['small','medium','big',''],
];

const TMODE_LABELS = ['physical' => 'פיזי', 'online' => 'מקוון', 'hybrid' => 'היברידי'];
const APP_FIELDS = ['name','notes','color','status','sort_order'];
const APP_ITEM_FIELDS = ['app_id','kind','title','body','done','done_at','sort_order'];

function baseUrl() {
    $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    return $scheme . '://' . ($_SERVER['HTTP_HOST'] ?? 'localhost') . ($_SERVER['SCRIPT_NAME'] ?? '/api/api.php');
}

/** URL of oauth_callback.php, which lives next to api.php. Must exactly match the
 *  "Authorized redirect URI" registered on the Google OAuth client. */
function gcalRedirectUri() {
    $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    $dir = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/api/api.php')), '/');
    return $scheme . '://' . ($_SERVER['HTTP_HOST'] ?? 'localhost') . $dir . '/oauth_callback.php';
}

/** Signs a short-lived OAuth "state" value so oauth_callback.php can trust it came from us,
 *  without ever putting our app password in a URL (which Google would see as a Referer). */
function gcalSignState($password) {
    $ts = time();
    return $ts . '.' . hash_hmac('sha256', (string)$ts, $password);
}
function gcalVerifyState($state, $password) {
    $parts = explode('.', (string)$state, 2);
    if (count($parts) !== 2) return false;
    [$ts, $sig] = $parts;
    if (!ctype_digit($ts) || abs(time() - (int)$ts) > 600) return false;
    return hash_equals(hash_hmac('sha256', $ts, $password), $sig);
}

/* ---------- self-describing contract (no auth needed) ---------- */
function helpDoc() {
    $b = baseUrl();
    return [
        'name' => 'Tasks GTD API',
        'purpose' => 'Personal GTD task manager. Agents should use THIS HTTP API directly — do not automate the web UI.',
        'base_url' => $b,
        'auth' => 'Send header  X-Key: <password>  OR add  ?key=<password>  to the URL. Ask the owner for the password.',
        'how_to_call' => 'Every action is  ' . $b . '?action=<name>[&key=...] . GET for reads, POST with a JSON body for writes.',
        'enums' => ENUMS,
        'task_fields' => [
            'title' => 'string, required',
            'notes' => 'free text',
            'project_id' => 'number or null — or use "project" (name) instead',
            'project' => 'project NAME; resolved to an existing project or a new one is created (write actions only)',
            'status' => 'one of ' . implode(' / ', ENUMS['status']) . '. Use "draft" for bulk-captured items that the owner should approve first — drafts are hidden from every normal view and surface only in the review screen. "never" = כבר לא יקרה (parked, listed under that heading in All, hidden from Now).',
            'context' => 'where it happens: ' . implode(' / ', array_filter(ENUMS['context'])),
            'energy' => 'how much energy it needs: low / medium / high',
            'size' => 'how big/long: small / medium / big',
            'is_next' => '0 or 1 — mark as the next action of its project',
            'due_date' => 'YYYY-MM-DD or ""',
            'snoozed_until' => 'YYYY-MM-DD HH:MM:SS (UTC) or "" — hidden from "now" until then',
        ],
        'training_fields' => [
            'topic' => 'subject of the session', 'place' => 'venue name or platform',
            'mode' => 'physical / online / hybrid',
            'date' => 'YYYY-MM-DD', 'time_from' => 'HH:MM', 'time_to' => 'HH:MM',
            'contact_name / contact_phone / contact_email / contact_role' => 'contact person details',
            'pay_amount / pay_process' => 'payment sum and process', 'pay_received' => '0/1',
            'people_count' => 'expected attendance', 'audience' => 'audience traits, prior knowledge, what they already covered',
            'style' => 'workshop / inspiration / lecture...', 'ideas' => 'session ideas', 'tools' => 'tools to teach',
            'equipment' => 'equipment teachers need', 'structure' => 'requested structure', 'message' => 'requested core message',
            'slides_url / recording_url' => 'links',
            'course_id / course' => 'link this training to a course (השתלמות): pass course_id, or "course":"part of its name" (409 + candidates if ambiguous, "" detaches). One course can back many trainings.',
            'followups' => 'JSON array [{"label":"...","done":0|1}] — the per-training follow-up checklist. Items can be removed or added freely (a physical session has no recording to send). Legacy fu_recording/fu_whatsapp/fu_takeaways are only a fallback for rows written before this field.',
            'notes' => 'free text', 'client_id' => 'optional client-generated id for idempotent offline sync',
        ],
        'course_fields' => [
            'name / number / summary / notes' => 'course name; official course number (מס\' השתלמות) once approved; a descriptive line (audience, days, scope); a small free note',
            'sessions' => 'JSON array (send a real array). Each: {"n":1,"date":"YYYY-MM-DD","date_text":"לתיאום" (only when no real date),"from":"HH:MM","to":"HH:MM","hours":3 (academic hours),"mode":"online|physical|async|hybrid|","mode_text":"free text e.g. room/platform","topic":"","content":"","product":"what participants hand in","facilitator":"name","mine":true|false}. mine=false marks a session that is NOT the owner\'s responsibility (another facilitator) — the UI greys those out.',
            'assignment' => 'the summary assignment (מטלת הסיכום) and its requirements, plain text',
            'rubric' => 'JSON {"headers":["קריטריון","משקל","בסיסי","בינוני","מיטבי"],"rows":[[...],...]} — or plain text',
            'syllabus_url / meet_url / classroom_url / group_url' => 'links used by the welcome email: syllabus doc, meeting link, Google Classroom, invite link to the group on openstuff.co.il',
            'assignment_url' => 'link to the designed summary-assignment + rubric document (Drive); included in the welcome email',
            'whatsapp_url' => 'invite link (chat.whatsapp.com/...) of the companion WhatsApp group; shown as a copy button in the syllabus window (not part of the welcome email)',
            'welcome' => 'saved text of the welcome email. Empty = the app builds it from the fields above plus the global welcome_signature setting.',
            'audience / equipment / people_count / place' => 'general info about the whole course (stored once, not per session): audience traits and prior knowledge, equipment teachers need, expected attendance, place/platform',
            'contact_name / contact_role / contact_phone / contact_email' => 'the course contact person',
            'sessions[].prep / sessions[].status / sessions[].slides_url' => 'per-session prep notes (free text), prep status ""|working|ready, and a link to the slides of that session',
            'status' => 'active | done | archived',
            'client_id' => 'optional client-generated id for idempotent sync',
        ],
        'project_fields' => [
            'name / notes / color / status' => 'basics; status = active | idea | someday | never | done | archived. "idea" hides the project\'s tasks from Now/All (reach them only by opening the project, which lives on the Ideas tab). "never" = כבר לא יקרה.',
            'active_days' => 'which weekdays this project is live, as a comma list of day numbers (0=Sunday .. 6=Saturday), e.g. "0,2,4". Empty = always. On other days its tasks are hidden from the "now" screen, so day-bound projects stop crowding it.',
        ],
        'targeting_a_task' => 'For update/complete/reopen/delete pass {"id":N} OR {"match":"substring of the title"}. If "match" is ambiguous you get HTTP 409 with a candidates list — refine or use the id.',
        'actions' => [
            'help'           => 'GET  — this document (no auth).',
            'state'          => 'GET  — compact snapshot: projects + open tasks + upcoming trainings (token-cheap). Best first call.',
            'all'            => 'GET  — full dump { projects, tasks } including completed.',
            'task_create'    => 'POST — create one task. Body = task fields (title required).',
            'task_update'    => 'POST — { id|match, ...fields to change }.',
            'task_complete'  => 'POST — { id|match } → status=done, sets completed_at.',
            'task_reopen'    => 'POST — { id|match } → back to next.',
            'task_delete'    => 'POST — { id|match } (snapshot kept for restore).',
            'bulk_add'       => 'POST — { tasks:[ {..}|"title", ... ] }. Best for pasting a pile.',
            'project_create' => 'POST — { name, color?, notes?, status? }.',
            'project_update' => 'POST — { id, ...fields }.',
            'project_delete' => 'POST — { id } (archives it).',
            'training_upsert'=> 'POST — create/update a training session. Update by {id}, or by {client_id} if it exists, else insert. See training_fields.',
            'training_delete'=> 'POST — { id } (snapshot kept for restore).',
            'courses'        => 'GET  — compact list of courses (id, name, number, sessions, my_sessions, first date). Use course_upsert/course_delete to change them; "all" returns them in full with sessions.',
            'course_upsert'  => 'POST — create/update a course. Update by {id}, {client_id}, or {match:"part of the name"} (409 + candidates if ambiguous); else insert (name required). See course_fields.',
            'course_delete'  => 'POST — { id | match } (snapshot kept for restore; trainings linked to it become standalone).',
            'diet_days'      => 'GET  — diet journal (diet.html): ?from=YYYY-MM-DD&to=YYYY-MM-DD optional. Returns {days:{date:{date,events:[{id,item,text?,meal:morning|noon|evening,time:HH:MM|null}],pilates,walk,weight}}}. pilates/walk = minutes, weight = kg.',
            'diet_day_set'   => 'POST — { date:"YYYY-MM-DD", day:{events,pilates,walk,weight} } replaces that whole day; day null/empty deletes it.',
            'setting_set'    => 'POST — { key:"welcome_signature", value:"..." } the signature block appended to every welcome email.',
            'orphans'        => 'GET  — open tasks that have no parent project, plus the project list to pick from.',
            'adopt'          => 'POST — attach existing tasks to a parent project in bulk: { project:"name" | project_id:N, tasks:[ 12, 15, "substring of a title" ] }. Ids and title substrings can be mixed; anything ambiguous comes back under "problems" instead of failing the whole call.',
            'app_upsert'     => 'POST — app-idea container: { id?, name, notes?, color?, status? }.',
            'app_delete'     => 'POST — { id } (deletes its items too; snapshot kept).',
            'item_upsert'    => 'POST — one line inside an app: { id?, app_id, kind, title, body?, done? }. kind = heading | idea | feature | prompt. A "prompt" keeps its text in body. New items go to the end.',
            'item_delete'    => 'POST — { id }.',
            'items_reorder'  => 'POST — { ids:[...] } sets sort_order by array position (drag & drop).',
            'ops'            => 'POST — { ops:[ {action, ...}, ... ] } run in order; returns per-op ok/error. One round-trip for many changes.',
            'completed'      => 'GET  — everything that got finished, bucketed into Friday..Thursday weeks (Asia/Jerusalem). Includes both tasks and items ticked off inside an app-idea list (each row carries source=task|app, and app items also carry app + kind). Params: weeks=N (default 4, max 26) | week=N (0=this week, 1=last week) | from=YYYY-MM-DD&to=YYYY-MM-DD | project=<name substring, matches an app name too> | tasks_only=1 to exclude app items | flat=1 for one plain list | limit=N. Each week returns count, by_project breakdown and the list with day names. Use this to report what got done.',
            'history'        => 'GET  — ?limit=100 recent changes with before-snapshots.',
            'restore'        => 'POST — { history_id } revert an item to that snapshot.',
            'export'         => 'GET  — full backup JSON.',
            'feed_url'       => 'GET  — the private ICS calendar-subscription URL (for Google Calendar "add from URL").',
            'ics'            => 'GET  — ?token=<feed token> the iCalendar feed itself (text/calendar). Auth via feed token, not the password.',
            'gcal_status'    => 'GET  — owner-only: whether two-way Google Calendar sync is connected.',
            'gcal_sync'      => 'GET/POST — owner-only: pull calendar changes into trainings now. Training writes auto-push to Calendar when connected; agents do not need to call this.',
        ],
        'examples' => [
            'add a tagged task' =>
                'POST ' . $b . '?action=task_create   body: {"title":"לקנות מתנה לרות","project":"ימי הולדת","context":"out","energy":"low","size":"small","status":"next"}',
            'mark done by title' =>
                'POST ' . $b . '?action=task_complete   body: {"match":"מתנה לרות"}',
            'paste a pile' =>
                'POST ' . $b . '?action=bulk_add   body: {"tasks":[{"title":"א","context":"home"},{"title":"ב","project":"בית","energy":"high"}]}',
            'many changes at once' =>
                'POST ' . $b . '?action=ops   body: {"ops":[{"action":"task_create","title":"חדשה"},{"action":"task_complete","match":"ישנה"},{"action":"task_update","match":"דוח","energy":"high"}]}',
        ],
        'tips' => [
            'Call state first to learn ids, project names and current tags.',
            'Prefer match over id when you only know the title.',
            'Prefer ops to batch several edits into a single request.',
            'Only fill the fields you know — every tag is optional.',
        ],
    ];
}

$action = $_GET['action'] ?? '';

if ($action === 'help') { out(helpDoc()); }

/* ---------- ICS calendar feed (read-only, authed by FEED_TOKEN) ---------- */
if ($action === 'ics') {
    $tok = $_GET['token'] ?? '';
    if (!isset($FEED_TOKEN) || $FEED_TOKEN === '' || !hash_equals($FEED_TOKEN, (string)$tok)) {
        http_response_code(401);
        header('Content-Type: text/plain; charset=utf-8');
        echo 'unauthorized feed token';
        exit;
    }
    $db = new PDO('sqlite:' . $DB_PATH);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $rows = [];
    try {
        $rows = $db->query("SELECT * FROM trainings WHERE date != '' ORDER BY date")->fetchAll(PDO::FETCH_ASSOC);
    } catch (Throwable $e) { $rows = []; }

    $host = $_SERVER['HTTP_HOST'] ?? 'chepti.com';
    $esc = function ($s) {
        $s = str_replace(["\\", "\n", ",", ";"], ["\\\\", "\\n", "\\,", "\\;"], (string)$s);
        return $s;
    };
    // fold long lines to <=75 octets per RFC 5545
    $fold = function ($line) {
        $out = ''; $len = 0;
        foreach (preg_split('//u', $line, -1, PREG_SPLIT_NO_EMPTY) as $ch) {
            $b = strlen($ch);
            if ($len + $b > 73) { $out .= "\r\n "; $len = 1; }
            $out .= $ch; $len += $b;
        }
        return $out;
    };

    $L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//chepti//tasks//HE',
          'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:הדרכות', 'X-WR-TIMEZONE:Asia/Jerusalem'];

    foreach ($rows as $t) {
        $date = str_replace('-', '', $t['date']);          // YYYYMMDD
        $allDay = empty($t['time_from']);
        $L[] = 'BEGIN:VEVENT';
        $L[] = 'UID:training-' . $t['id'] . '@' . $host;
        $L[] = 'DTSTAMP:' . gmdate('Ymd\THis\Z');
        if ($allDay) {
            $end = gmdate('Ymd', strtotime($t['date'] . ' +1 day'));
            $L[] = 'DTSTART;VALUE=DATE:' . $date;
            $L[] = 'DTEND;VALUE=DATE:' . $end;
        } else {
            $from = str_replace(':', '', $t['time_from']) . '00';
            $to = $t['time_to'] ? str_replace(':', '', $t['time_to']) . '00'
                                : sprintf('%02d0000', (int)substr($t['time_from'], 0, 2) + 2);
            $L[] = 'DTSTART;TZID=Asia/Jerusalem:' . $date . 'T' . $from;
            $L[] = 'DTEND;TZID=Asia/Jerusalem:' . $date . 'T' . $to;
        }
        $modeLabel = TMODE_LABELS[$t['mode']] ?? '';
        $summary = trim(($modeLabel ? "[$modeLabel] " : '') . ($t['topic'] ?: 'הדרכה'));
        $L[] = $fold('SUMMARY:' . $esc($summary));
        if ($t['place']) $L[] = $fold('LOCATION:' . $esc($t['place']));

        $desc = [];
        if ($modeLabel) $desc[] = "אופן: $modeLabel";
        if ($t['contact_name'] || $t['contact_phone']) $desc[] = 'איש קשר: ' . trim($t['contact_name'] . ' ' . $t['contact_phone']);
        if ($t['people_count']) $desc[] = 'משתתפים: ' . $t['people_count'];
        if ($t['message']) $desc[] = 'מסר: ' . $t['message'];
        if ($t['slides_url']) $desc[] = 'מצגת: ' . $t['slides_url'];
        if ($t['recording_url']) $desc[] = 'הקלטה: ' . $t['recording_url'];
        if ($t['notes']) $desc[] = $t['notes'];
        if ($desc) $L[] = $fold('DESCRIPTION:' . $esc(implode("\n", $desc)));
        $L[] = 'END:VEVENT';
    }
    $L[] = 'END:VCALENDAR';

    header('Content-Type: text/calendar; charset=utf-8');
    header('Content-Disposition: inline; filename="trainings.ics"');
    echo implode("\r\n", $L) . "\r\n";
    exit;
}

/* ---------- auth gate ---------- */
$key = $_SERVER['HTTP_X_KEY'] ?? $_GET['key'] ?? '';
if (!hash_equals($PASSWORD, (string)$key)) {
    http_response_code(401);
    out(['error' => 'unauthorized', 'hint' => 'send header X-Key or ?key=; see ?action=help']);
}

/* ---------- db ---------- */
$db = new PDO('sqlite:' . $DB_PATH);
$db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
$db->exec('PRAGMA journal_mode = WAL');
$db->exec('PRAGMA foreign_keys = ON');

$db->exec("CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    color TEXT DEFAULT '',
    notes TEXT DEFAULT '',
    status TEXT DEFAULT 'active',
    sort_order INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now'))
)");
// באילו ימים בשבוע הפרויקט אקטיבי — רשימת מספרי ימים (0=ראשון .. 6=שבת).
// ריק = תמיד אקטיבי. בימים אחרים המשימות שלו לא מוצגות בתצוגת "עכשיו".
try { $db->exec("ALTER TABLE projects ADD COLUMN active_days TEXT DEFAULT ''"); } catch (Throwable $e) { /* exists */ }

$db->exec("CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    notes TEXT DEFAULT '',
    project_id INTEGER,
    status TEXT DEFAULT 'inbox',
    context TEXT DEFAULT '',
    energy TEXT DEFAULT '',
    size TEXT DEFAULT '',
    is_next INTEGER DEFAULT 0,
    due_date TEXT DEFAULT '',
    snoozed_until TEXT DEFAULT '',
    completed_at TEXT DEFAULT '',
    sort_order INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
)");
$db->exec("CREATE TABLE IF NOT EXISTS trainings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_id TEXT DEFAULT '',              -- offline-created id, for idempotent upsert
    topic TEXT DEFAULT '',
    place TEXT DEFAULT '',
    mode TEXT DEFAULT '',                   -- physical | online | hybrid
    date TEXT DEFAULT '',                   -- YYYY-MM-DD
    time_from TEXT DEFAULT '',
    time_to TEXT DEFAULT '',
    contact_name TEXT DEFAULT '',
    contact_phone TEXT DEFAULT '',
    contact_email TEXT DEFAULT '',
    contact_role TEXT DEFAULT '',
    pay_amount TEXT DEFAULT '',
    pay_process TEXT DEFAULT '',
    pay_received INTEGER DEFAULT 0,
    people_count TEXT DEFAULT '',
    audience TEXT DEFAULT '',
    style TEXT DEFAULT '',
    ideas TEXT DEFAULT '',
    tools TEXT DEFAULT '',
    equipment TEXT DEFAULT '',
    structure TEXT DEFAULT '',
    message TEXT DEFAULT '',
    slides_url TEXT DEFAULT '',
    recording_url TEXT DEFAULT '',
    fu_recording INTEGER DEFAULT 0,
    fu_whatsapp INTEGER DEFAULT 0,
    fu_takeaways INTEGER DEFAULT 0,
    notes TEXT DEFAULT '',
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
)");
// migration: add columns to an already-existing trainings table (ignore if present)
foreach ([
    'mode' => "TEXT DEFAULT ''",
    'gcal_event_id' => "TEXT DEFAULT ''",   // linked Google Calendar event, once synced
    'gcal_updated' => "TEXT DEFAULT ''",    // event's Google 'updated' timestamp we last saw (conflict check)
    // per-training follow-up checklist as JSON [{label, done}] — replaces the three fixed
    // fu_* flags, which stay for historical rows and are used as a fallback when empty
    'followups' => "TEXT DEFAULT ''",
    // השתלמות שההדרכה הזו שייכת לה (או חלק ממנה); ריק = הדרכה עצמאית
    'course_id' => "INTEGER DEFAULT NULL",
] as $col => $decl) {
    try { $db->exec("ALTER TABLE trainings ADD COLUMN $col $decl"); } catch (Throwable $e) { /* exists */ }
}

// השתלמויות: סילבוס, מטלה, מחוון ונוסח "ברוכים הבאים". מפגש הוא אובייקט בתוך sessions (JSON).
$db->exec("CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_id TEXT DEFAULT '',
    name TEXT NOT NULL DEFAULT '',
    number TEXT DEFAULT '',                 -- מס' השתלמות (מצפן), ניתן אחרי אישור
    summary TEXT DEFAULT '',                -- שורת תיאור: קהל, ימים, היקף, הערות כלליות
    sessions TEXT DEFAULT '',               -- JSON [{n,date,date_text,from,to,hours,mode,mode_text,topic,content,product,facilitator,mine}]
    assignment TEXT DEFAULT '',             -- מטלת הסיכום והדרישות
    rubric TEXT DEFAULT '',                 -- JSON {headers:[..],rows:[[..]]} או טקסט חופשי
    syllabus_url TEXT DEFAULT '',
    meet_url TEXT DEFAULT '',
    classroom_url TEXT DEFAULT '',
    group_url TEXT DEFAULT '',              -- הזמנה לקבוצה ב'חומר פתוח'
    welcome TEXT DEFAULT '',                -- נוסח מייל ברוכים הבאים (ריק = נבנה מהשדות)
    notes TEXT DEFAULT '',
    status TEXT DEFAULT 'active',           -- active | done | archived
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
)");
// קישור קבוצת הוואטסאפ המלווה (נוסף אחרי היצירה הראשונית של הטבלה)
try { $db->exec("ALTER TABLE courses ADD COLUMN whatsapp_url TEXT DEFAULT ''"); } catch (Throwable $e) { /* exists */ }
foreach (['status_url', 'status_view_url'] as $col) { try { $db->exec("ALTER TABLE courses ADD COLUMN $col TEXT DEFAULT ''"); } catch (Throwable $e) { /* exists */ } }
// קישור למסמך מטלת הסיכום והמחוון (בדרייב) — נכנס למייל ברוכים הבאים
try { $db->exec("ALTER TABLE courses ADD COLUMN assignment_url TEXT DEFAULT ''"); } catch (Throwable $e) { /* exists */ }
// מידע כללי על ההשתלמות כולה (במקום לשכפל אותו בכל הדרכה/מפגש)
foreach (['audience','equipment','people_count','place','contact_name','contact_role','contact_phone','contact_email'] as $col) {
    try { $db->exec("ALTER TABLE courses ADD COLUMN $col TEXT DEFAULT ''"); } catch (Throwable $e) { /* exists */ }
}

// יומן דיאטה: שורה ליום (date = YYYY-MM-DD), data = JSON {events:[{id,item,text?,meal,time}], pilates, walk, weight}
$db->exec("CREATE TABLE IF NOT EXISTS diet_days (
    date TEXT PRIMARY KEY,
    data TEXT NOT NULL DEFAULT '{}',
    updated_at TEXT DEFAULT (datetime('now'))
)");

// רעיונות לאפליקציות: כל אפליקציה היא מיכל, ובתוכה רשימה מסודרת אחת של פריטים.
// היררכיה קלה מושגת ע"י פריט מסוג heading שמשמש ככותרת קטנה בתוך הרשימה —
// כך גרירה אחת מסדרת גם כותרות וגם תוכן, בלי עצים מקוננים.
$db->exec("CREATE TABLE IF NOT EXISTS apps (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    notes TEXT DEFAULT '',
    color TEXT DEFAULT '',
    status TEXT DEFAULT 'active',       -- active | someday | done | archived
    sort_order INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
)");
$db->exec("CREATE TABLE IF NOT EXISTS app_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    app_id INTEGER NOT NULL,
    kind TEXT DEFAULT 'idea',           -- heading | idea | feature | prompt
    title TEXT DEFAULT '',
    body TEXT DEFAULT '',               -- לפרומפטים: גוף הפרומפט עצמו
    done INTEGER DEFAULT 0,
    sort_order INTEGER DEFAULT 0,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
)");
$db->exec("CREATE INDEX IF NOT EXISTS idx_app_items_app ON app_items(app_id, sort_order)");
// זמן סימון הביצוע — בלעדיו אין איך לשבץ פריט שבוצע לשבוע הנכון בנצחונות
try { $db->exec("ALTER TABLE app_items ADD COLUMN done_at TEXT DEFAULT ''"); } catch (Throwable $e) { /* exists */ }
// מילוי לאחור לפריטים שסומנו לפני שהעמודה נוספה — updated_at הוא הקירוב הטוב ביותר
$db->exec("UPDATE app_items SET done_at = updated_at WHERE done = 1 AND (done_at IS NULL OR done_at = '')");

$db->exec("CREATE TABLE IF NOT EXISTS history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    entity TEXT NOT NULL,
    entity_id INTEGER NOT NULL,
    action TEXT NOT NULL,
    snapshot TEXT NOT NULL,
    at TEXT DEFAULT (datetime('now'))
)");

// key/value store for runtime state that isn't training/task data: OAuth tokens, the
// chosen calendar id, last-sync bookkeeping. Deliberately separate from config.php,
// which holds only the static app credentials (client id/secret).
$db->exec("CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT DEFAULT ''
)");

/* ---------- helpers ---------- */
function body() {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function rowOrFail($db, $table, $id) {
    $st = $db->prepare("SELECT * FROM $table WHERE id = ?");
    $st->execute([$id]);
    $row = $st->fetch(PDO::FETCH_ASSOC);
    if (!$row) fail("$table #$id not found", 404);
    return $row;
}

function logHistory($db, $entity, $entityId, $action, $snapshot) {
    $st = $db->prepare("INSERT INTO history (entity, entity_id, action, snapshot) VALUES (?,?,?,?)");
    $st->execute([$entity, $entityId, $action, json_encode($snapshot, JSON_UNESCAPED_UNICODE)]);
}

/** Resolve {"project":"name"} → project_id (existing, matched case-insensitively, or newly created). */
function resolveProjectInto($db, &$data) {
    if (!array_key_exists('project', $data)) return;
    $name = trim((string)$data['project']);
    unset($data['project']);
    if ($name === '') return;
    $st = $db->prepare("SELECT id FROM projects WHERE name = ? COLLATE NOCASE LIMIT 1");
    $st->execute([$name]);
    $pid = $st->fetchColumn();
    if (!$pid) {
        $db->prepare("INSERT INTO projects (name) VALUES (?)")->execute([$name]);
        $pid = (int)$db->lastInsertId();
        logHistory($db, 'project', $pid, 'create', rowOrFail($db, 'projects', $pid));
    }
    $data['project_id'] = (int)$pid;
}

/** Find a course by id or by a readable name fragment. Ambiguity -> 409 with candidates. */
function resolveCourseId($db, $ref) {
    if (is_numeric($ref)) return (int)$ref;
    $m = trim((string)$ref);
    if ($m === '') fail('provide a course id or name');
    $st = $db->prepare("SELECT id, name, number FROM courses WHERE name LIKE ? AND status != 'archived' ORDER BY id");
    $st->execute(['%' . $m . '%']);
    $rows = $st->fetchAll(PDO::FETCH_ASSOC);
    if (!$rows) fail("no course matches \"$m\"", 404);
    if (count($rows) > 1) fail("\"$m\" matches " . count($rows) . " courses — refine or use the id", 409, ['candidates' => $rows]);
    return (int)$rows[0]['id'];
}

/** {"course":"name fragment"} on a training -> course_id. Empty string detaches. */
function resolveCourseInto($db, &$data) {
    if (!array_key_exists('course', $data)) return;
    $ref = $data['course']; unset($data['course']);
    $data['course_id'] = ($ref === '' || $ref === null) ? null : resolveCourseId($db, $ref);
}

/** sessions / rubric may arrive as real JSON (array/object) or as an already-encoded string. */
function normalizeCourseData(&$data) {
    foreach (COURSE_JSON_FIELDS as $f) {
        if (!array_key_exists($f, $data)) continue;
        $v = $data[$f];
        if (is_array($v)) $data[$f] = json_encode($v, JSON_UNESCAPED_UNICODE);
        elseif ($f === 'sessions' && is_string($v) && $v !== '') {
            $d = json_decode($v, true);
            if (!is_array($d)) fail('sessions must be a JSON array');
        }
    }
}

/** Resolve a task by {"id"} or {"match": title-substring}. $scope: 'open' | 'done' | 'any'. */
function resolveTaskId($db, $data, $scope = 'open') {
    if (!empty($data['id'])) return (int)$data['id'];
    $m = trim((string)($data['match'] ?? ''));
    if ($m === '') fail('provide "id" or "match"');
    $where = "title LIKE ?";
    if ($scope === 'open') $where .= " AND status NOT IN ('done','dropped')";
    if ($scope === 'done') $where .= " AND status = 'done'";
    $st = $db->prepare("SELECT id, title, status FROM tasks WHERE $where ORDER BY id DESC");
    $st->execute(['%' . $m . '%']);
    $rows = $st->fetchAll(PDO::FETCH_ASSOC);
    if (!$rows) { // fall back to any scope
        $st = $db->prepare("SELECT id, title, status FROM tasks WHERE title LIKE ? ORDER BY id DESC");
        $st->execute(['%' . $m . '%']);
        $rows = $st->fetchAll(PDO::FETCH_ASSOC);
    }
    if (!$rows) fail("no task matches \"$m\"", 404);
    if (count($rows) > 1) fail("\"$m\" matches " . count($rows) . " tasks — refine or use id", 409, ['candidates' => $rows]);
    return (int)$rows[0]['id'];
}

function insertTask($db, $data) {
    resolveProjectInto($db, $data);
    $title = trim($data['title'] ?? '');
    if ($title === '') fail('title required');
    $cols = ['title']; $vals = [$title];
    foreach (TASK_FIELDS as $f) {
        if ($f !== 'title' && array_key_exists($f, $data)) { $cols[] = $f; $vals[] = $data[$f]; }
    }
    $ph = implode(',', array_fill(0, count($cols), '?'));
    $db->prepare("INSERT INTO tasks (" . implode(',', $cols) . ") VALUES ($ph)")->execute($vals);
    $row = rowOrFail($db, 'tasks', (int)$db->lastInsertId());
    logHistory($db, 'task', $row['id'], 'create', $row);
    return $row;
}

function updateEntity($db, $table, $entity, $data, $allowed, $action = 'update') {
    $id = (int)($data['id'] ?? 0);
    $before = rowOrFail($db, $table, $id);
    $sets = []; $vals = [];
    foreach ($allowed as $f) {
        if (array_key_exists($f, $data)) { $sets[] = "$f = ?"; $vals[] = $data[$f]; }
    }
    if (!$sets) fail('no fields to update');
    if ($table === 'tasks') $sets[] = "updated_at = datetime('now')";
    $vals[] = $id;
    $db->prepare("UPDATE $table SET " . implode(', ', $sets) . " WHERE id = ?")->execute($vals);
    logHistory($db, $entity, $id, $action, $before);
    return rowOrFail($db, $table, $id);
}

/* =====================================================================
 * Google Calendar two-way sync.
 *
 * Every field of a training round-trips through the event's description as
 * "[Label] value" blocks (multi-line values run until the next [Label]),
 * plus a trailing hidden "TASKS-ID: n" line that links the event back to our
 * row. Title/location/start/end map to native Calendar fields. An event
 * created directly in Calendar (no TASKS-ID yet) is *adopted*: we create a
 * training for it and write the id back onto the event.
 *
 * All of this is optional and self-disabling: every entry point checks
 * gcalConfigured() first and quietly no-ops if OAuth hasn't been set up yet,
 * so trainings work exactly as before until the owner connects a calendar.
 * ===================================================================== */

function getSetting($db, $key, $default = '') {
    $st = $db->prepare("SELECT value FROM settings WHERE key = ?");
    $st->execute([$key]);
    $v = $st->fetchColumn();
    return $v === false ? $default : $v;
}
function setSetting($db, $key, $value) {
    $db->prepare("INSERT INTO settings (key, value) VALUES (?, ?)
                  ON CONFLICT(key) DO UPDATE SET value = excluded.value")->execute([$key, (string)$value]);
}

function gcalConfigured($db) {
    global $GCAL_CLIENT_ID, $GCAL_CLIENT_SECRET;
    return !empty($GCAL_CLIENT_ID) && !empty($GCAL_CLIENT_SECRET) && getSetting($db, 'gcal_refresh_token') !== '';
}

/** Curl helper for Google's REST APIs. Throws ApiError with Google's message on failure. */
function gcalHttp($method, $url, $token = null, $body = null, $isForm = false) {
    $ch = curl_init($url);
    $headers = [];
    if ($token) $headers[] = 'Authorization: Bearer ' . $token;
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $method);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 15);
    if ($body !== null) {
        if ($isForm) {
            curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($body));
            $headers[] = 'Content-Type: application/x-www-form-urlencoded';
        } else {
            curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body, JSON_UNESCAPED_UNICODE));
            $headers[] = 'Content-Type: application/json';
        }
    }
    curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
    $raw = curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $err = curl_error($ch);
    curl_close($ch);
    if ($raw === false) fail("google api network error: $err", 502);
    $json = json_decode($raw, true);
    if ($code >= 300) fail('google api error: ' . ($json['error']['message'] ?? $json['error_description'] ?? $raw), 502);
    return $json;
}

/** Returns a live access token, refreshing via the stored refresh_token if the cached one expired. */
function gcalAccessToken($db) {
    global $GCAL_CLIENT_ID, $GCAL_CLIENT_SECRET;
    if (!gcalConfigured($db)) return null;
    $cached = getSetting($db, 'gcal_access_token');
    $expires = (int)getSetting($db, 'gcal_token_expires', '0');
    if ($cached && time() < $expires - 60) return $cached;

    $refresh = getSetting($db, 'gcal_refresh_token');
    $resp = gcalHttp('POST', 'https://oauth2.googleapis.com/token', null, [
        'client_id' => $GCAL_CLIENT_ID, 'client_secret' => $GCAL_CLIENT_SECRET,
        'refresh_token' => $refresh, 'grant_type' => 'refresh_token',
    ], true);
    setSetting($db, 'gcal_access_token', $resp['access_token']);
    setSetting($db, 'gcal_token_expires', time() + (int)($resp['expires_in'] ?? 3000));
    return $resp['access_token'];
}

const GCAL_SECTIONS = [
    'mode'         => 'מקוון/פיזי',
    'contact'      => 'איש קשר',
    'pay'          => 'תשלום',
    'pay_received' => 'תשלום התקבל',
    'audience_num' => 'כמה אנשים',
    'style'        => 'סגנון',
    'audience'     => 'קהל וידע קודם',
    'ideas'        => 'רעיונות',
    'tools'        => 'כלים',
    'message'      => 'מסר מרכזי',
    'structure'    => 'מבנה מבוקש',
    'equipment'    => 'ציוד למורים',
    'slides_url'   => 'מצגת',
    'recording_url'=> 'הקלטה',
    'followups'    => 'פעולות משלימות',
    'notes'        => 'הערות',
];

const FU_LEGACY = [
    'fu_recording' => 'לשלוח הקלטה',
    'fu_whatsapp'  => 'קבוצת וואטסאפ מלווה',
    'fu_takeaways' => 'עם מה יוצאים מהמפגש',
];

/** Follow-up checklist of a training: the JSON list, or the three legacy flags if it's empty. */
function fuList($t) {
    $raw = $t['followups'] ?? '';
    if ($raw !== '') {
        $list = json_decode($raw, true);
        if (is_array($list)) {
            return array_values(array_filter($list, function ($f) {
                return is_array($f) && trim($f['label'] ?? '') !== '';
            }));
        }
    }
    $out = [];
    foreach (FU_LEGACY as $col => $label) {
        $out[] = ['label' => $label, 'done' => (int)($t[$col] ?? 0)];
    }
    return $out;
}

/** Builds the Calendar event body from a training row. */
function gcalBuildEvent($t) {
    $modeLabel = TMODE_LABELS[$t['mode']] ?? '';
    $summary = trim(($modeLabel ? "[$modeLabel] " : '') . ($t['topic'] ?: 'הדרכה'));

    $lines = [];
    if ($t['contact_name'] || $t['contact_phone'] || $t['contact_email'] || $t['contact_role']) {
        $lines[] = '[' . GCAL_SECTIONS['contact'] . '] ' . implode(' | ', array_filter([
            $t['contact_name'], $t['contact_role'], $t['contact_phone'], $t['contact_email'],
        ]));
    }
    if ($t['pay_amount'] || $t['pay_process']) {
        $lines[] = '[' . GCAL_SECTIONS['pay'] . '] ' . implode(' | ', array_filter([$t['pay_amount'], $t['pay_process']]));
    }
    $lines[] = '[' . GCAL_SECTIONS['pay_received'] . '] ' . ($t['pay_received'] == 1 ? 'כן' : 'לא');
    if ($t['people_count']) $lines[] = '[' . GCAL_SECTIONS['audience_num'] . '] ' . $t['people_count'];
    if ($t['style']) $lines[] = '[' . GCAL_SECTIONS['style'] . '] ' . $t['style'];
    foreach (['audience','ideas','tools','message','structure','equipment','slides_url','recording_url'] as $f) {
        if (!empty($t[$f])) $lines[] = '[' . GCAL_SECTIONS[$f] . "]\n" . $t[$f];
    }
    $fu = array_map(
        function ($f) { return ($f['done'] ? '[v] ' : '[ ] ') . $f['label']; },
        fuList($t)
    );
    if ($fu) $lines[] = '[' . GCAL_SECTIONS['followups'] . '] ' . implode(' | ', $fu);
    if ($t['notes']) $lines[] = '[' . GCAL_SECTIONS['notes'] . "]\n" . $t['notes'];
    $lines[] = '';
    $lines[] = 'TASKS-ID: ' . $t['id'];

    $event = [
        'summary' => $summary,
        'description' => implode("\n", $lines),
    ];
    if ($t['place']) $event['location'] = $t['place'];
    if ($t['date']) {
        if ($t['time_from']) {
            $end = $t['time_to'] ?: sprintf('%02d:%02d', ((int)substr($t['time_from'], 0, 2) + 2) % 24, (int)substr($t['time_from'], 3, 2));
            $event['start'] = ['dateTime' => $t['date'] . 'T' . $t['time_from'] . ':00', 'timeZone' => 'Asia/Jerusalem'];
            $event['end'] = ['dateTime' => $t['date'] . 'T' . $end . ':00', 'timeZone' => 'Asia/Jerusalem'];
        } else {
            $endDate = gmdate('Y-m-d', strtotime($t['date'] . ' +1 day'));
            $event['start'] = ['date' => $t['date']];
            $event['end'] = ['date' => $endDate];
        }
    }
    return $event;
}

/** Parses an incoming Calendar event back into training fields. Returns [fields, tasksId|null]. */
function gcalParseEvent($event) {
    $summary = $event['summary'] ?? '';
    $mode = '';
    if (preg_match('/^\[([^\]]+)\]\s*(.*)$/su', $summary, $m)) {
        $label = trim($m[1]);
        $found = array_search($label, TMODE_LABELS);
        if ($found !== false) { $mode = $found; $summary = $m[2]; }
    }

    $desc = $event['description'] ?? '';
    $tasksId = null;
    if (preg_match('/TASKS-ID:\s*(\d+)/', $desc, $m)) $tasksId = (int)$m[1];
    $desc = preg_replace('/\s*TASKS-ID:\s*\d+\s*$/', '', $desc);

    $labelToField = array_flip(GCAL_SECTIONS);
    $sections = [];
    $cur = null;
    foreach (preg_split('/\r?\n/', $desc) as $line) {
        if (preg_match('/^\[([^\]]+)\]\s*(.*)$/u', $line, $m)) {
            $cur = trim($m[1]);
            $sections[$cur] = trim($m[2]);
        } elseif ($cur !== null) {
            $sections[$cur] = trim($sections[$cur] . "\n" . $line);
        }
    }

    $fields = ['topic' => trim($summary), 'mode' => $mode];
    if (!empty($event['location'])) $fields['place'] = $event['location'];
    $start = $event['start']['dateTime'] ?? $event['start']['date'] ?? null;
    if ($start) {
        $fields['date'] = substr($start, 0, 10);
        $fields['time_from'] = isset($event['start']['dateTime']) ? substr($start, 11, 5) : '';
        $end = $event['end']['dateTime'] ?? null;
        $fields['time_to'] = $end ? substr($end, 11, 5) : '';
    }
    foreach ($sections as $label => $val) {
        $f = $labelToField[$label] ?? null;
        if ($f === 'contact') {
            $parts = array_map('trim', explode('|', $val));
            $fields['contact_name'] = $parts[0] ?? ''; $fields['contact_role'] = $parts[1] ?? '';
            $fields['contact_phone'] = $parts[2] ?? ''; $fields['contact_email'] = $parts[3] ?? '';
        } elseif ($f === 'pay') {
            $parts = array_map('trim', explode('|', $val));
            $fields['pay_amount'] = $parts[0] ?? ''; $fields['pay_process'] = $parts[1] ?? '';
        } elseif ($f === 'pay_received') {
            $fields['pay_received'] = (mb_strpos($val, 'כן') !== false) ? 1 : 0;
        } elseif ($f === 'audience_num') {
            $fields['people_count'] = $val;
        } elseif ($f === 'followups') {
            $list = [];
            foreach (explode('|', $val) as $part) {
                $part = trim($part);
                if ($part === '') continue;
                $done = 0;
                if (preg_match('/^\[\s*([vVxX✓])?\s*\]\s*(.*)$/u', $part, $mm)) {
                    $done = ($mm[1] ?? '') !== '' ? 1 : 0;
                    $part = trim($mm[2]);
                }
                if ($part !== '') $list[] = ['label' => $part, 'done' => $done];
            }
            if ($list) $fields['followups'] = json_encode($list, JSON_UNESCAPED_UNICODE);
        } elseif ($f) {
            $fields[$f] = $val;
        }
    }
    if (!$sections && trim($desc) !== '') $fields['notes'] = trim($desc);
    return [$fields, $tasksId];
}

/** Push one training to its Calendar event: create if new, update if linked. Silently no-ops if not configured. */
function gcalPushTraining($db, $trainingId) {
    if (!gcalConfigured($db)) return;
    $token = gcalAccessToken($db);
    $calId = getSetting($db, 'gcal_calendar_id');
    if (!$token || !$calId) return;
    $t = rowOrFail($db, 'trainings', $trainingId);
    $event = gcalBuildEvent($t);
    $base = 'https://www.googleapis.com/calendar/v3/calendars/' . rawurlencode($calId) . '/events';
    if (!empty($t['gcal_event_id'])) {
        $resp = gcalHttp('PATCH', $base . '/' . rawurlencode($t['gcal_event_id']), $token, $event);
    } else {
        $resp = gcalHttp('POST', $base, $token, $event);
    }
    $db->prepare("UPDATE trainings SET gcal_event_id = ?, gcal_updated = ? WHERE id = ?")
       ->execute([$resp['id'], $resp['updated'] ?? '', $trainingId]);
}

/** Delete the linked Calendar event for a training, if any. Silently no-ops on any failure. */
function gcalDeleteEvent($db, $eventId) {
    if (!gcalConfigured($db) || !$eventId) return;
    try {
        $token = gcalAccessToken($db);
        $calId = getSetting($db, 'gcal_calendar_id');
        if ($token && $calId) {
            gcalHttp('DELETE', 'https://www.googleapis.com/calendar/v3/calendars/' . rawurlencode($calId) . '/events/' . rawurlencode($eventId), $token);
        }
    } catch (Throwable $e) { /* event already gone or unreachable — not fatal */ }
}

/** Pulls events changed since the last sync, updates/creates/adopts trainings. Returns a small summary. */
function gcalPullChanges($db) {
    if (!gcalConfigured($db)) return ['skipped' => 'not configured'];
    $token = gcalAccessToken($db);
    $calId = getSetting($db, 'gcal_calendar_id');
    if (!$token || !$calId) return ['skipped' => 'no calendar selected'];

    $updatedMin = getSetting($db, 'gcal_last_sync');
    $base = 'https://www.googleapis.com/calendar/v3/calendars/' . rawurlencode($calId) . '/events';
    $params = ['singleEvents' => 'true', 'showDeleted' => 'true', 'maxResults' => 250];
    if ($updatedMin) $params['updatedMin'] = $updatedMin; else $params['timeMin'] = gmdate('Y-m-d\TH:i:s\Z', strtotime('-3 months'));

    $created = 0; $updated = 0; $adopted = 0; $skippedCancelled = 0;
    $pageToken = null;
    $syncStamp = gmdate('Y-m-d\TH:i:s.v\Z');
    do {
        if ($pageToken) $params['pageToken'] = $pageToken;
        $resp = gcalHttp('GET', $base . '?' . http_build_query($params), $token);
        foreach ($resp['items'] ?? [] as $event) {
            if (($event['status'] ?? '') === 'cancelled') { $skippedCancelled++; continue; }
            [$fields, $tasksId] = gcalParseEvent($event);

            $localId = null;
            if ($tasksId) {
                $st = $db->prepare("SELECT id FROM trainings WHERE id = ?"); $st->execute([$tasksId]);
                if ($st->fetchColumn()) $localId = $tasksId;
            }
            if (!$localId) {
                $st = $db->prepare("SELECT id FROM trainings WHERE gcal_event_id = ?"); $st->execute([$event['id']]);
                $localId = $st->fetchColumn() ?: null;
            }

            if ($localId) {
                $row = rowOrFail($db, 'trainings', $localId);
                if (($event['updated'] ?? '') === $row['gcal_updated']) continue; // our own last push, nothing new
                $sets = []; $vals = [];
                foreach (TRAINING_FIELDS as $f) if (array_key_exists($f, $fields)) { $sets[] = "$f=?"; $vals[] = $fields[$f]; }
                $sets[] = "gcal_event_id=?"; $vals[] = $event['id'];
                $sets[] = "gcal_updated=?"; $vals[] = $event['updated'] ?? '';
                $sets[] = "updated_at=datetime('now')";
                $vals[] = $localId;
                $db->prepare("UPDATE trainings SET " . implode(',', $sets) . " WHERE id=?")->execute($vals);
                $updated++;
            } else {
                $cols = ['gcal_event_id', 'gcal_updated']; $vals = [$event['id'], $event['updated'] ?? ''];
                foreach (TRAINING_FIELDS as $f) if (array_key_exists($f, $fields)) { $cols[] = $f; $vals[] = $fields[$f]; }
                $ph = implode(',', array_fill(0, count($cols), '?'));
                $db->prepare("INSERT INTO trainings (" . implode(',', $cols) . ") VALUES ($ph)")->execute($vals);
                $newId = (int)$db->lastInsertId();
                logHistory($db, 'training', $newId, 'create', rowOrFail($db, 'trainings', $newId));
                // adopt: write the new id back onto the event so future edits match by TASKS-ID
                try {
                    $adoptedEvent = gcalHttp('PATCH',
                        'https://www.googleapis.com/calendar/v3/calendars/' . rawurlencode($calId) . '/events/' . rawurlencode($event['id']),
                        $token, ['description' => rtrim($event['description'] ?? '') . "\n\nTASKS-ID: $newId"]);
                    $db->prepare("UPDATE trainings SET gcal_updated=? WHERE id=?")->execute([$adoptedEvent['updated'] ?? '', $newId]);
                } catch (Throwable $e) { /* adoption is best-effort */ }
                $created++; $adopted++;
            }
        }
        $pageToken = $resp['nextPageToken'] ?? null;
    } while ($pageToken);

    setSetting($db, 'gcal_last_sync', $syncStamp);
    return ['created' => $created, 'updated' => $updated, 'adopted' => $adopted, 'cancelled_seen' => $skippedCancelled];
}

function projectMap($db) {
    $map = [];
    foreach ($db->query("SELECT id, name FROM projects")->fetchAll(PDO::FETCH_ASSOC) as $p) {
        $map[$p['id']] = $p['name'];
    }
    return $map;
}

function compactTask($t, $projMap) {
    $o = ['id' => (int)$t['id'], 'title' => $t['title'], 'status' => $t['status']];
    if (!empty($t['project_id']) && isset($projMap[$t['project_id']])) $o['project'] = $projMap[$t['project_id']];
    foreach (['context','energy','size','due_date','notes'] as $f) if (!empty($t[$f])) $o[$f] = $t[$f];
    if ($t['is_next'] == 1) $o['is_next'] = true;
    if (!empty($t['snoozed_until']) && $t['snoozed_until'] > gmdate('Y-m-d H:i:s')) $o['snoozed'] = true;
    return $o;
}

/* ---------- dispatch: returns a payload array (does not emit) ---------- */
function dispatch($db, $action, $data) {
    switch ($action) {

    case 'state': {
        $projMap = projectMap($db);
        $projects = $db->query("SELECT id, name, color, status FROM projects WHERE status != 'archived' ORDER BY sort_order, id")->fetchAll(PDO::FETCH_ASSOC);
        $hide = [];
        foreach ($projects as $p) {
            if (in_array($p['status'], ['idea', 'never', 'done'], true)) $hide[(int)$p['id']] = true;
        }
        $tasks = $db->query("SELECT * FROM tasks WHERE status NOT IN ('done','dropped','draft','never') ORDER BY is_next DESC, sort_order, id")->fetchAll(PDO::FETCH_ASSOC);
        $tasks = array_values(array_filter($tasks, function ($t) use ($hide) {
            $pid = (int)($t['project_id'] ?? 0);
            return !$pid || empty($hide[$pid]);
        }));
        $open = array_map(function ($t) use ($projMap) { return compactTask($t, $projMap); }, $tasks);
        $doneToday = $db->query("SELECT COUNT(*) FROM tasks WHERE status='done' AND completed_at >= '" . gmdate('Y-m-d') . " 00:00:00'")->fetchColumn();
        $st = $db->prepare("SELECT id, topic, place, date, time_from, time_to FROM trainings WHERE date >= ? ORDER BY date LIMIT 5");
        $st->execute([gmdate('Y-m-d')]);
        return [
            'projects' => array_map(function ($p) { return ['id' => (int)$p['id'], 'name' => $p['name'], 'status' => $p['status']]; }, $projects),
            'open_tasks' => $open,
            'upcoming_trainings' => $st->fetchAll(PDO::FETCH_ASSOC),
            'counts' => ['open' => count($open), 'done_today' => (int)$doneToday],
            'now' => gmdate('Y-m-d H:i:s'),
        ];
    }

    case 'all': {
        return [
            'projects' => $db->query("SELECT * FROM projects ORDER BY sort_order, id")->fetchAll(PDO::FETCH_ASSOC),
            'tasks' => $db->query("SELECT * FROM tasks ORDER BY sort_order, id")->fetchAll(PDO::FETCH_ASSOC),
            'trainings' => $db->query("SELECT * FROM trainings ORDER BY CASE WHEN date='' THEN 1 ELSE 0 END, date, id")->fetchAll(PDO::FETCH_ASSOC),
            'apps' => $db->query("SELECT * FROM apps ORDER BY sort_order, id")->fetchAll(PDO::FETCH_ASSOC),
            'app_items' => $db->query("SELECT * FROM app_items ORDER BY app_id, sort_order, id")->fetchAll(PDO::FETCH_ASSOC),
            'courses' => $db->query("SELECT * FROM courses WHERE status != 'archived' ORDER BY id")->fetchAll(PDO::FETCH_ASSOC),
            'settings' => ['welcome_signature' => getSetting($db, 'welcome_signature')],
            'now' => gmdate('Y-m-d H:i:s'),
        ];
    }

    case 'setting_set': {
        $k = (string)($data['key'] ?? '');
        if (!in_array($k, SETTING_KEYS, true)) fail('unknown setting; allowed: ' . implode(', ', SETTING_KEYS));
        setSetting($db, $k, (string)($data['value'] ?? ''));
        return ['key' => $k, 'value' => getSetting($db, $k)];
    }

    case 'courses': {
        // compact listing for agents: no long text, just what is needed to pick one
        $rows = $db->query("SELECT * FROM courses WHERE status != 'archived' ORDER BY id")->fetchAll(PDO::FETCH_ASSOC);
        return ['courses' => array_map(function ($c) {
            $s = json_decode($c['sessions'] ?: '[]', true) ?: [];
            $mine = count(array_filter($s, function ($x) { return !isset($x['mine']) || $x['mine']; }));
            return ['id' => (int)$c['id'], 'name' => $c['name'], 'number' => $c['number'],
                    'sessions' => count($s), 'my_sessions' => $mine,
                    'first' => $s ? ($s[0]['date'] ?? '') : ''];
        }, $rows)];
    }

    case 'course_upsert': {
        // by id, else client_id (idempotent offline retry), else by readable name via {"match":"..."}, else insert
        normalizeCourseData($data);
        $id = 0;
        if (!empty($data['id']) && is_numeric($data['id'])) $id = (int)$data['id'];
        elseif (!empty($data['client_id'])) {
            $st = $db->prepare("SELECT id FROM courses WHERE client_id = ? LIMIT 1");
            $st->execute([$data['client_id']]);
            $id = (int)$st->fetchColumn();
        }
        if (!$id && !empty($data['match'])) $id = resolveCourseId($db, $data['match']);
        if ($id) {
            $before = rowOrFail($db, 'courses', $id);
            $sets = []; $vals = [];
            foreach (COURSE_FIELDS as $f) if (array_key_exists($f, $data)) { $sets[] = "$f = ?"; $vals[] = $data[$f]; }
            if (!$sets) fail('no fields to update');
            $sets[] = "updated_at = datetime('now')";
            $vals[] = $id;
            $db->prepare("UPDATE courses SET " . implode(', ', $sets) . " WHERE id = ?")->execute($vals);
            logHistory($db, 'course', $id, 'update', $before);
            return ['course' => rowOrFail($db, 'courses', $id)];
        }
        if (trim((string)($data['name'] ?? '')) === '') fail('name required');
        $cols = []; $vals = [];
        foreach (COURSE_FIELDS as $f) if (array_key_exists($f, $data)) { $cols[] = $f; $vals[] = $data[$f]; }
        $ph = implode(',', array_fill(0, count($cols), '?'));
        $db->prepare("INSERT INTO courses (" . implode(',', $cols) . ") VALUES ($ph)")->execute($vals);
        $row = rowOrFail($db, 'courses', (int)$db->lastInsertId());
        logHistory($db, 'course', $row['id'], 'create', $row);
        return ['course' => $row];
    }

    case 'course_delete': {
        $id = resolveCourseId($db, $data['id'] ?? ($data['match'] ?? ''));
        $before = rowOrFail($db, 'courses', $id);
        logHistory($db, 'course', $id, 'delete', $before);
        // trainings that pointed at it simply become standalone again
        $db->prepare("UPDATE trainings SET course_id = NULL WHERE course_id = ?")->execute([$id]);
        $db->prepare("DELETE FROM courses WHERE id = ?")->execute([$id]);
        return ['deleted' => $id];
    }

    case 'training_upsert': {
        resolveCourseInto($db, $data);
        // Update by id; else by client_id (idempotent for offline retries); else insert.
        $id = 0;
        if (!empty($data['id']) && is_numeric($data['id'])) {
            $id = (int)$data['id'];
        } elseif (!empty($data['client_id'])) {
            $st = $db->prepare("SELECT id FROM trainings WHERE client_id = ? LIMIT 1");
            $st->execute([$data['client_id']]);
            $id = (int)$st->fetchColumn();
        }
        if ($id) {
            $data['id'] = $id;
            $sets = []; $vals = [];
            foreach (TRAINING_FIELDS as $f) {
                if (array_key_exists($f, $data)) { $sets[] = "$f = ?"; $vals[] = $data[$f]; }
            }
            if (!$sets) fail('no fields to update');
            $before = rowOrFail($db, 'trainings', $id);
            $sets[] = "updated_at = datetime('now')";
            $vals[] = $id;
            $db->prepare("UPDATE trainings SET " . implode(', ', $sets) . " WHERE id = ?")->execute($vals);
            logHistory($db, 'training', $id, 'update', $before);
            try { gcalPushTraining($db, $id); } catch (Throwable $e) { /* sync is best-effort, never blocks the save */ }
            return ['training' => rowOrFail($db, 'trainings', $id)];
        }
        $cols = []; $vals = [];
        foreach (TRAINING_FIELDS as $f) {
            if (array_key_exists($f, $data)) { $cols[] = $f; $vals[] = $data[$f]; }
        }
        if (!$cols) fail('no fields');
        $ph = implode(',', array_fill(0, count($cols), '?'));
        $db->prepare("INSERT INTO trainings (" . implode(',', $cols) . ") VALUES ($ph)")->execute($vals);
        $newId = (int)$db->lastInsertId();
        $row = rowOrFail($db, 'trainings', $newId);
        logHistory($db, 'training', $row['id'], 'create', $row);
        try { gcalPushTraining($db, $newId); } catch (Throwable $e) { /* best-effort */ }
        return ['training' => rowOrFail($db, 'trainings', $newId)];
    }

    case 'training_delete': {
        $id = (int)($data['id'] ?? 0);
        $before = rowOrFail($db, 'trainings', $id);
        logHistory($db, 'training', $id, 'delete', $before);
        gcalDeleteEvent($db, $before['gcal_event_id']);
        $db->prepare("DELETE FROM trainings WHERE id = ?")->execute([$id]);
        return ['deleted' => $id];
    }

    case 'app_upsert': {
        $id = (int)($data['id'] ?? 0);
        if ($id) return ['app' => updateEntity($db, 'apps', 'app', $data, APP_FIELDS)];
        $name = trim($data['name'] ?? '');
        if ($name === '') fail('name required');
        $cols = ['name']; $vals = [$name];
        foreach (APP_FIELDS as $f) {
            if ($f !== 'name' && array_key_exists($f, $data)) { $cols[] = $f; $vals[] = $data[$f]; }
        }
        $ph = implode(',', array_fill(0, count($cols), '?'));
        $db->prepare("INSERT INTO apps (" . implode(',', $cols) . ") VALUES ($ph)")->execute($vals);
        $row = rowOrFail($db, 'apps', (int)$db->lastInsertId());
        logHistory($db, 'app', $row['id'], 'create', $row);
        return ['app' => $row];
    }

    case 'app_delete': {
        $id = (int)($data['id'] ?? 0);
        $before = rowOrFail($db, 'apps', $id);
        $before['items'] = $db->query("SELECT * FROM app_items WHERE app_id = $id")->fetchAll(PDO::FETCH_ASSOC);
        logHistory($db, 'app', $id, 'delete', $before);
        $db->prepare("DELETE FROM app_items WHERE app_id = ?")->execute([$id]);
        $db->prepare("DELETE FROM apps WHERE id = ?")->execute([$id]);
        return ['deleted' => $id];
    }

    case 'item_upsert': {
        $id = (int)($data['id'] ?? 0);
        // סימון בוצע חותם זמן, וביטול הסימון מנקה אותו — אלא אם נשלח done_at מפורש
        if (array_key_exists('done', $data) && !array_key_exists('done_at', $data)) {
            $data['done_at'] = ((int)$data['done'] === 1) ? gmdate('Y-m-d H:i:s') : '';
        }
        if ($id) {
            $sets = []; $vals = [];
            foreach (APP_ITEM_FIELDS as $f) {
                if (array_key_exists($f, $data)) { $sets[] = "$f = ?"; $vals[] = $data[$f]; }
            }
            if (!$sets) fail('no fields to update');
            rowOrFail($db, 'app_items', $id);
            $sets[] = "updated_at = datetime('now')";
            $vals[] = $id;
            $db->prepare("UPDATE app_items SET " . implode(', ', $sets) . " WHERE id = ?")->execute($vals);
            return ['item' => rowOrFail($db, 'app_items', $id)];
        }
        $appId = (int)($data['app_id'] ?? 0);
        if (!$appId) fail('app_id required');
        // חדש נכנס לסוף הרשימה של אותה אפליקציה
        if (!array_key_exists('sort_order', $data)) {
            $st = $db->prepare("SELECT COALESCE(MAX(sort_order), 0) + 1 FROM app_items WHERE app_id = ?");
            $st->execute([$appId]);
            $data['sort_order'] = (int)$st->fetchColumn();
        }
        $cols = []; $vals = [];
        foreach (APP_ITEM_FIELDS as $f) {
            if (array_key_exists($f, $data)) { $cols[] = $f; $vals[] = $data[$f]; }
        }
        $ph = implode(',', array_fill(0, count($cols), '?'));
        $db->prepare("INSERT INTO app_items (" . implode(',', $cols) . ") VALUES ($ph)")->execute($vals);
        return ['item' => rowOrFail($db, 'app_items', (int)$db->lastInsertId())];
    }

    case 'item_delete': {
        $id = (int)($data['id'] ?? 0);
        $before = rowOrFail($db, 'app_items', $id);
        logHistory($db, 'app_item', $id, 'delete', $before);
        $db->prepare("DELETE FROM app_items WHERE id = ?")->execute([$id]);
        return ['deleted' => $id];
    }

    case 'items_reorder': {
        $ids = $data['ids'] ?? [];
        if (!is_array($ids) || !$ids) fail('ids array required');
        $st = $db->prepare("UPDATE app_items SET sort_order = ? WHERE id = ?");
        foreach (array_values($ids) as $i => $itemId) $st->execute([$i + 1, (int)$itemId]);
        return ['ok' => true, 'count' => count($ids)];
    }

    /* משימות יתומות — נכנסו בדרכים שונות בלי פרויקט אב */
    case 'orphans': {
        $rows = $db->query("SELECT * FROM tasks
                            WHERE (project_id IS NULL OR project_id = '' OR project_id = 0)
                              AND status NOT IN ('done','dropped')
                            ORDER BY id DESC")->fetchAll(PDO::FETCH_ASSOC);
        $projMap = projectMap($db);
        return [
            'count' => count($rows),
            'tasks' => array_map(function ($t) use ($projMap) { return compactTask($t, $projMap); }, $rows),
            'projects' => $db->query("SELECT id, name FROM projects WHERE status != 'archived' ORDER BY sort_order, id")->fetchAll(PDO::FETCH_ASSOC),
        ];
    }

    /* שיוך משימות קיימות לפרויקט אב — בכמות, לפי id או לפי כותרת */
    case 'adopt': {
        $target = $data;
        resolveProjectInto($db, $target);          // תומך ב-{"project":"שם"} וגם ביצירה
        $projectId = (int)($target['project_id'] ?? 0);
        if (!$projectId) fail('project or project_id required');
        rowOrFail($db, 'projects', $projectId);

        $wanted = $data['tasks'] ?? $data['ids'] ?? [];
        if (!is_array($wanted) || !$wanted) fail('tasks array required (ids or title substrings)');

        $st = $db->prepare("UPDATE tasks SET project_id = ?, updated_at = datetime('now') WHERE id = ?");
        $moved = []; $problems = [];
        foreach ($wanted as $w) {
            try {
                $tid = is_numeric($w) ? (int)$w : resolveTaskId($db, ['match' => (string)$w], 'any');
                $before = rowOrFail($db, 'tasks', $tid);
                $st->execute([$projectId, $tid]);
                logHistory($db, 'task', $tid, 'update', $before);
                $moved[] = ['id' => $tid, 'title' => $before['title']];
            } catch (ApiError $e) {
                $problems[] = array_merge(['input' => $w, 'error' => $e->getMessage()], $e->extra);
            }
        }
        $out = ['project_id' => $projectId, 'moved' => count($moved), 'tasks' => $moved];
        if ($problems) $out['problems'] = $problems;
        return $out;
    }

    case 'task_create':
        return ['task' => insertTask($db, $data)];

    case 'task_update': {
        $data['id'] = resolveTaskId($db, $data, 'any');
        resolveProjectInto($db, $data);
        return ['task' => updateEntity($db, 'tasks', 'task', $data, TASK_FIELDS)];
    }

    case 'task_complete': {
        $id = resolveTaskId($db, $data, 'open');
        $d = ['id' => $id, 'status' => 'done', 'completed_at' => gmdate('Y-m-d H:i:s'), 'is_next' => 0];
        return ['task' => updateEntity($db, 'tasks', 'task', $d, TASK_FIELDS, 'complete')];
    }

    case 'task_reopen': {
        $id = resolveTaskId($db, $data, 'done');
        $d = ['id' => $id, 'status' => 'next', 'completed_at' => ''];
        return ['task' => updateEntity($db, 'tasks', 'task', $d, TASK_FIELDS, 'reopen')];
    }

    case 'task_delete': {
        $id = resolveTaskId($db, $data, 'any');
        $before = rowOrFail($db, 'tasks', $id);
        logHistory($db, 'task', $id, 'delete', $before);
        $db->prepare("DELETE FROM tasks WHERE id = ?")->execute([$id]);
        return ['deleted' => $id];
    }

    case 'bulk_add': {
        $items = $data['tasks'] ?? [];
        if (!is_array($items) || !$items) fail('tasks array required');
        $created = [];
        foreach ($items as $item) {
            if (is_string($item)) $item = ['title' => $item];
            $created[] = insertTask($db, $item);
        }
        return ['created' => $created, 'count' => count($created)];
    }

    case 'project_create': {
        $name = trim($data['name'] ?? '');
        if ($name === '') fail('name required');
        $cols = ['name']; $vals = [$name];
        foreach (PROJECT_FIELDS as $f) {
            if ($f !== 'name' && array_key_exists($f, $data)) { $cols[] = $f; $vals[] = $data[$f]; }
        }
        $ph = implode(',', array_fill(0, count($cols), '?'));
        $db->prepare("INSERT INTO projects (" . implode(',', $cols) . ") VALUES ($ph)")->execute($vals);
        $row = rowOrFail($db, 'projects', (int)$db->lastInsertId());
        logHistory($db, 'project', $row['id'], 'create', $row);
        return ['project' => $row];
    }

    case 'project_update':
        return ['project' => updateEntity($db, 'projects', 'project', $data, PROJECT_FIELDS)];

    case 'project_delete': {
        $id = (int)($data['id'] ?? 0);
        $before = rowOrFail($db, 'projects', $id);
        logHistory($db, 'project', $id, 'delete', $before);
        $db->prepare("UPDATE projects SET status='archived' WHERE id = ?")->execute([$id]);
        return ['archived' => $id];
    }

    case 'history': {
        $limit = min(500, max(1, (int)($_GET['limit'] ?? 100)));
        $st = $db->prepare("SELECT * FROM history ORDER BY id DESC LIMIT ?");
        $st->execute([$limit]);
        $rows = $st->fetchAll(PDO::FETCH_ASSOC);
        foreach ($rows as &$r) { $r['snapshot'] = json_decode($r['snapshot'], true); }
        return ['history' => $rows];
    }

    case 'restore': {
        $hid = (int)($data['history_id'] ?? 0);
        $h = rowOrFail($db, 'history', $hid);
        $snap = json_decode($h['snapshot'], true);
        if (!$snap || empty($snap['id'])) fail('bad snapshot');
        $tables = ['project' => 'projects', 'training' => 'trainings', 'app' => 'apps', 'app_item' => 'app_items', 'task' => 'tasks', 'course' => 'courses'];
        $fields = ['project' => PROJECT_FIELDS, 'training' => TRAINING_FIELDS, 'app' => APP_FIELDS, 'app_item' => APP_ITEM_FIELDS, 'task' => TASK_FIELDS, 'course' => COURSE_FIELDS];
        $table = $tables[$h['entity']] ?? 'tasks';
        $allowed = $fields[$h['entity']] ?? TASK_FIELDS;
        $st = $db->prepare("SELECT * FROM $table WHERE id = ?");
        $st->execute([$snap['id']]);
        if ($st->fetch(PDO::FETCH_ASSOC)) {
            return ['restored' => updateEntity($db, $table, $h['entity'], $snap, $allowed, 'restore')];
        }
        $cols = ['id']; $vals = [$snap['id']];
        foreach ($allowed as $f) {
            if (array_key_exists($f, $snap)) { $cols[] = $f; $vals[] = $snap[$f]; }
        }
        $ph = implode(',', array_fill(0, count($cols), '?'));
        $db->prepare("INSERT INTO $table (" . implode(',', $cols) . ") VALUES ($ph)")->execute($vals);
        $restored = rowOrFail($db, $table, $snap['id']);
        logHistory($db, $h['entity'], $snap['id'], 'restore', $restored);
        return ['restored' => $restored];
    }

    case 'feed_url': {
        global $FEED_TOKEN;
        if (empty($FEED_TOKEN)) fail('feed token not configured', 500);
        return ['ics_url' => baseUrl() . '?action=ics&token=' . rawurlencode($FEED_TOKEN)];
    }

    case 'gcal_status': {
        global $GCAL_CLIENT_ID, $GCAL_CLIENT_SECRET;
        return [
            'has_credentials' => !empty($GCAL_CLIENT_ID) && !empty($GCAL_CLIENT_SECRET),
            'connected' => gcalConfigured($db),
            'calendar_id' => getSetting($db, 'gcal_calendar_id'),
            'last_sync' => getSetting($db, 'gcal_last_sync'),
        ];
    }

    case 'gcal_auth_url': {
        global $GCAL_CLIENT_ID, $PASSWORD;
        if (empty($GCAL_CLIENT_ID)) fail('Google client id/secret not set in config.php yet', 400);
        $params = [
            'client_id' => $GCAL_CLIENT_ID,
            'redirect_uri' => gcalRedirectUri(),
            'response_type' => 'code',
            'scope' => 'https://www.googleapis.com/auth/calendar',
            'access_type' => 'offline',
            'prompt' => 'consent',
            'state' => gcalSignState($PASSWORD),
        ];
        return ['auth_url' => 'https://accounts.google.com/o/oauth2/v2/auth?' . http_build_query($params)];
    }

    case 'gcal_calendars': {
        if (!gcalConfigured($db)) fail('not connected yet', 400);
        $token = gcalAccessToken($db);
        $resp = gcalHttp('GET', 'https://www.googleapis.com/calendar/v3/users/me/calendarList?minAccessRole=writer', $token);
        $list = array_map(function ($c) { return ['id' => $c['id'], 'name' => $c['summary']]; }, $resp['items'] ?? []);
        return ['calendars' => $list];
    }

    case 'gcal_create_calendar': {
        if (!gcalConfigured($db)) fail('not connected yet', 400);
        $name = trim($data['name'] ?? 'הדרכות');
        $token = gcalAccessToken($db);
        $resp = gcalHttp('POST', 'https://www.googleapis.com/calendar/v3/calendars', $token, [
            'summary' => $name, 'timeZone' => 'Asia/Jerusalem',
        ]);
        setSetting($db, 'gcal_calendar_id', $resp['id']);
        return ['calendar' => ['id' => $resp['id'], 'name' => $resp['summary']]];
    }

    case 'gcal_set_calendar': {
        $id = trim($data['calendar_id'] ?? '');
        if (!$id) fail('calendar_id required');
        setSetting($db, 'gcal_calendar_id', $id);
        setSetting($db, 'gcal_last_sync', ''); // force a full resync against the newly chosen calendar
        return ['ok' => true];
    }

    case 'gcal_sync':
        return gcalPullChanges($db);

    case 'gcal_disconnect': {
        foreach (['gcal_refresh_token','gcal_access_token','gcal_token_expires','gcal_calendar_id','gcal_last_sync'] as $k) {
            $db->prepare("DELETE FROM settings WHERE key = ?")->execute([$k]);
        }
        return ['ok' => true];
    }

    /* Completed tasks, bucketed into Friday→Thursday weeks (the owner celebrates
     * wins on Thursday, so the week must end there). completed_at is stored UTC;
     * everything here is converted to Asia/Jerusalem before bucketing, otherwise
     * a task finished late at night lands in the wrong day. */
    case 'completed': {
        $p = array_merge($_GET, is_array($data) ? $data : []);
        $tz = new DateTimeZone('Asia/Jerusalem');
        $utc = new DateTimeZone('UTC');
        $DAYS = ['ראשון','שני','שלישי','רביעי','חמישי','שישי','שבת'];

        // the Friday on/before a given local date
        $weekStartOf = function (DateTime $d) {
            $s = clone $d;
            $back = ((int)$s->format('w') - 5 + 7) % 7;   // 5 = Friday
            if ($back) $s->modify("-$back days");
            return $s->setTime(0, 0, 0);
        };

        $today = new DateTime('now', $tz);
        $flat = !empty($p['flat']);

        if (!empty($p['from']) || !empty($p['to'])) {
            $fromL = new DateTime(($p['from'] ?: '1970-01-01') . ' 00:00:00', $tz);
            $toL   = new DateTime(($p['to'] ?: $today->format('Y-m-d')) . ' 23:59:59', $tz);
        } else {
            $nWeeks = max(1, min(26, (int)($p['weeks'] ?? 4)));
            $offset = isset($p['week']) ? max(0, (int)$p['week']) : null;
            if ($offset !== null) { $nWeeks = 1; }
            $curStart = $weekStartOf(clone $today);
            $lastStart = clone $curStart;
            if ($offset) $lastStart->modify('-' . (7 * $offset) . ' days');
            $fromL = (clone $lastStart)->modify('-' . (7 * ($nWeeks - 1)) . ' days');
            $toL = (clone $lastStart)->modify('+6 days')->setTime(23, 59, 59);
        }

        $fromUtc = (clone $fromL)->setTimezone($utc)->format('Y-m-d H:i:s');
        $toUtc   = (clone $toL)->setTimezone($utc)->format('Y-m-d H:i:s');

        $st = $db->prepare("SELECT * FROM tasks WHERE status = 'done' AND completed_at != ''
                            AND completed_at BETWEEN ? AND ? ORDER BY completed_at DESC");
        $st->execute([$fromUtc, $toUtc]);
        $rows = $st->fetchAll(PDO::FETCH_ASSOC);

        // פריטים שסומנו כבוצעו בתוך אפליקציה נחשבים גם הם הישג — הם ממוזגים
        // לאותה רשימה, עם source=app כדי שאפשר להבדיל
        $appNames = [];
        foreach ($db->query("SELECT id, name FROM apps")->fetchAll(PDO::FETCH_ASSOC) as $a) {
            $appNames[$a['id']] = $a['name'];
        }
        if (empty($p['tasks_only'])) {
            $st2 = $db->prepare("SELECT * FROM app_items WHERE done = 1 AND done_at != ''
                                 AND done_at BETWEEN ? AND ? ORDER BY done_at DESC");
            $st2->execute([$fromUtc, $toUtc]);
            foreach ($st2->fetchAll(PDO::FETCH_ASSOC) as $it) {
                $rows[] = [
                    'id' => $it['id'],
                    'title' => $it['title'],
                    'completed_at' => $it['done_at'],
                    'project_id' => null,
                    'context' => '', 'energy' => '', 'size' => '',
                    '_source' => 'app',
                    '_app' => $appNames[$it['app_id']] ?? '',
                    '_kind' => $it['kind'],
                ];
            }
            usort($rows, function ($a, $b) { return strcmp($b['completed_at'], $a['completed_at']); });
        }

        $projMap = projectMap($db);
        $filterProject = trim((string)($p['project'] ?? ''));
        $limit = max(1, min(1000, (int)($p['limit'] ?? 500)));

        $curWeekStart = $weekStartOf(clone $today)->format('Y-m-d');
        $buckets = [];
        $flatList = [];
        $n = 0;
        foreach ($rows as $r) {
            $fromApp = ($r['_source'] ?? '') === 'app';
            // פריט מאפליקציה משתייך לאפליקציה שלו, לא לפרויקט
            $proj = $fromApp ? ($r['_app'] ?: 'אפליקציות')
                             : (!empty($r['project_id']) && isset($projMap[$r['project_id']]) ? $projMap[$r['project_id']] : '');
            if ($filterProject !== '' && mb_stripos($proj, $filterProject) === false) continue;
            if (++$n > $limit) break;

            $doneLocal = new DateTime($r['completed_at'], $utc);
            $doneLocal->setTimezone($tz);
            $ws = $weekStartOf(clone $doneLocal)->format('Y-m-d');

            $task = [
                'id' => (int)$r['id'],
                'title' => $r['title'],
                'completed_at' => $doneLocal->format('Y-m-d H:i'),
                'day' => $DAYS[(int)$doneLocal->format('w')],
                'source' => $fromApp ? 'app' : 'task',
            ];
            if ($fromApp) { $task['app'] = $r['_app']; $task['kind'] = $r['_kind']; }
            if ($proj) $task['project'] = $proj;
            foreach (['context','energy','size'] as $f) if (!empty($r[$f])) $task[$f] = $r[$f];

            if ($flat) { $flatList[] = $task; continue; }

            if (!isset($buckets[$ws])) {
                $wsD = new DateTime($ws . ' 00:00:00', $tz);
                $weD = (clone $wsD)->modify('+6 days');
                $diffWeeks = (int)round(((int)strtotime($curWeekStart) - (int)strtotime($ws)) / 604800);
                $buckets[$ws] = [
                    'week_start' => $ws,
                    'week_end' => $weD->format('Y-m-d'),
                    'label' => $diffWeeks === 0 ? 'השבוע' : ($diffWeeks === 1 ? 'שבוע שעבר' : "לפני $diffWeeks שבועות"),
                    'count' => 0,
                    'by_project' => [],
                    'tasks' => [],
                ];
            }
            $buckets[$ws]['count']++;
            $key = $proj ?: 'בלי פרויקט';
            $buckets[$ws]['by_project'][$key] = ($buckets[$ws]['by_project'][$key] ?? 0) + 1;
            $buckets[$ws]['tasks'][] = $task;
        }

        $out = [
            'timezone' => 'Asia/Jerusalem',
            'week_runs' => 'friday..thursday',
            'range' => ['from' => $fromL->format('Y-m-d'), 'to' => $toL->format('Y-m-d')],
            'total' => $flat ? count($flatList) : array_sum(array_column($buckets, 'count')),
        ];
        if ($flat) { $out['tasks'] = $flatList; }
        else { $out['weeks'] = array_values($buckets); }   // already newest-first
        return $out;
    }

    case 'export': {
        return [
            'exported_at' => gmdate('Y-m-d H:i:s'),
            'projects' => $db->query("SELECT * FROM projects")->fetchAll(PDO::FETCH_ASSOC),
            'tasks' => $db->query("SELECT * FROM tasks")->fetchAll(PDO::FETCH_ASSOC),
            'trainings' => $db->query("SELECT * FROM trainings")->fetchAll(PDO::FETCH_ASSOC),
            'apps' => $db->query("SELECT * FROM apps")->fetchAll(PDO::FETCH_ASSOC),
            'app_items' => $db->query("SELECT * FROM app_items")->fetchAll(PDO::FETCH_ASSOC),
            'courses' => $db->query("SELECT * FROM courses")->fetchAll(PDO::FETCH_ASSOC),
            'diet_days' => $db->query("SELECT * FROM diet_days ORDER BY date")->fetchAll(PDO::FETCH_ASSOC),
            'history' => array_map(
                function ($r) { $r['snapshot'] = json_decode($r['snapshot'], true); return $r; },
                $db->query("SELECT * FROM history")->fetchAll(PDO::FETCH_ASSOC)
            ),
        ];
    }

    case 'diet_days': {
        // ?from=YYYY-MM-DD&to=YYYY-MM-DD (אופציונלי). מחזיר {days:{date:{date,events,pilates,walk,weight}}}
        $ok = function ($v) { return is_string($v) && preg_match('/^\d{4}-\d{2}-\d{2}$/', $v); };
        $from = $ok($_GET['from'] ?? null) ? $_GET['from'] : '0000-00-00';
        $to = $ok($_GET['to'] ?? null) ? $_GET['to'] : '9999-12-31';
        $st = $db->prepare("SELECT date, data FROM diet_days WHERE date >= ? AND date <= ? ORDER BY date");
        $st->execute([$from, $to]);
        $days = [];
        foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $r) {
            $d = json_decode($r['data'], true);
            if (!is_array($d)) $d = [];
            $d['date'] = $r['date'];
            $days[$r['date']] = $d;
        }
        return ['days' => (object)$days];
    }

    case 'diet_day_set': {
        // { date:"YYYY-MM-DD", day:{events:[...], pilates, walk, weight} } — החלפת היום כולו. day ריק/null = מחיקת היום.
        $date = (string)($data['date'] ?? '');
        if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) fail('date must be YYYY-MM-DD');
        $day = $data['day'] ?? null;
        $clean = ['events' => [], 'pilates' => null, 'walk' => null, 'weight' => null];
        if (is_array($day)) {
            foreach (($day['events'] ?? []) as $e) {
                if (!is_array($e) || empty($e['item'])) continue;
                $ev = ['id' => (string)($e['id'] ?? ''), 'item' => mb_substr((string)$e['item'], 0, 40),
                       'meal' => in_array($e['meal'] ?? '', ['morning', 'noon', 'evening'], true) ? $e['meal'] : 'noon',
                       'time' => isset($e['time']) && preg_match('/^\d{2}:\d{2}$/', (string)$e['time']) ? $e['time'] : null];
                if (!empty($e['text'])) $ev['text'] = mb_substr((string)$e['text'], 0, 200);
                $clean['events'][] = $ev;
            }
            foreach (['pilates', 'walk', 'weight'] as $k) {
                $v = $day[$k] ?? null;
                $clean[$k] = (is_numeric($v) && $v > 0) ? $v + 0 : null;
            }
        }
        $empty = !$clean['events'] && !$clean['pilates'] && !$clean['walk'] && !$clean['weight'];
        if ($empty) {
            $db->prepare("DELETE FROM diet_days WHERE date = ?")->execute([$date]);
            return ['date' => $date, 'saved' => false];
        }
        $db->prepare("INSERT INTO diet_days (date, data, updated_at) VALUES (?, ?, datetime('now'))
                      ON CONFLICT(date) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at")
           ->execute([$date, json_encode($clean, JSON_UNESCAPED_UNICODE)]);
        return ['date' => $date, 'saved' => true, 'day' => $clean + ['date' => $date]];
    }

    default:
        fail('unknown action: ' . $action, 404);
    }
}

/* ---------- run ---------- */
try {
    if ($action === 'ops') {
        $ops = body()['ops'] ?? [];
        if (!is_array($ops) || !$ops) fail('ops array required');
        $results = [];
        foreach ($ops as $i => $op) {
            $act = $op['action'] ?? '';
            unset($op['action']);
            try {
                $results[] = ['i' => $i, 'action' => $act, 'ok' => true, 'result' => dispatch($db, $act, $op)];
            } catch (ApiError $e) {
                $results[] = array_merge(['i' => $i, 'action' => $act, 'ok' => false, 'error' => $e->getMessage()], $e->extra);
            }
        }
        out(['results' => $results, 'now' => gmdate('Y-m-d H:i:s')]);
    }

    out(dispatch($db, $action, body()));

} catch (ApiError $e) {
    http_response_code($e->status);
    out(array_merge(['error' => $e->getMessage()], $e->extra));
} catch (Throwable $e) {
    http_response_code(500);
    out(['error' => 'server error', 'detail' => $e->getMessage()]);
}
