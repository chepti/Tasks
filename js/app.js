/* ============ המשימות שלי — לוגיקה ============ */
'use strict';

const API = 'api/api.php';

/* ---------- אייקונים (Lucide) ---------- */
function ic(name, size = 20) {
  const paths = {
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
    home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    mapPin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    laptop: '<path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z"/><path d="M20.054 15.987H3.946"/>',
    phone: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
    shoppingBag: '<path d="M16 10a4 4 0 0 1-8 0"/><path d="M3.103 6.034h17.794"/><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    battery: '<path d="M 22 14 L 22 10"/><rect x="2" y="6" width="16" height="12" rx="2"/>',
    batteryLow: '<path d="M 22 14 L 22 10"/><rect x="2" y="6" width="16" height="12" rx="2"/><path d="M6 10v4"/>',
    batteryMed: '<path d="M 22 14 L 22 10"/><rect x="2" y="6" width="16" height="12" rx="2"/><path d="M6 10v4"/><path d="M10 10v4"/>',
    batteryFull: '<path d="M 22 14 L 22 10"/><rect x="2" y="6" width="16" height="12" rx="2"/><path d="M6 10v4"/><path d="M10 10v4"/><path d="M14 10v4"/>',
    calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    apple: '<path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 2 2 5"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    clipboard: '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6"/><path d="M9 16h6"/>',
    settings: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    partyPopper: '<path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"/><path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"/><path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"/><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"/>',
    rotateCcw: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    listTodo: '<rect x="3" y="5" width="6" height="6" rx="1"/><path d="m3 17 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
    graduationCap: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
    fileText: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
    hourglass: '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
    cloudSun: '<path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M20 12h2"/><path d="m19.07 4.93-1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
    checkCircle: '<path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',
    coffee: '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',
    presentation: '<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    banknote: '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01"/><path d="M18 12h.01"/>',
    send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    messageCircle: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
    cloudOff: '<path d="m2 2 20 20"/><path d="M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193"/><path d="M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
    monitor: '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    lightbulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    grip: '<circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/>',
    heading: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/>',
    messageSquare: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    cornerDownLeft: '<path d="M20 4v7a4 4 0 0 1-4 4H4"/><polyline points="9 10 4 15 9 20"/>',
    checkSquare: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/>',
    ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths[name] || ''}</svg>`;
}

/* ---------- מילונים ---------- */
const CONTEXTS = {
  home:     { label: 'בבית',    icon: 'home',        color: 'teal' },
  out:      { label: 'בחוץ',    icon: 'mapPin',      color: 'sky' },
  computer: { label: 'מחשב',    icon: 'laptop',      color: 'lilac' },
  phone:    { label: 'טלפון',   icon: 'phone',       color: 'rose' },
  errand:   { label: 'סידורים', icon: 'shoppingBag', color: 'peach' },
};
const ENERGY = {
  low:    { label: 'אנרגיה נמוכה',  short: 'נמוכה',  icon: 'batteryLow',  color: 'teal',  rank: 1 },
  medium: { label: 'אנרגיה בינונית', short: 'בינונית', icon: 'batteryMed',  color: 'peach', rank: 2 },
  high:   { label: 'אנרגיה גבוהה',  short: 'גבוהה',  icon: 'batteryFull', color: 'coral', rank: 3 },
};
const SIZE = {
  small:  { label: 'קטן',   icon: 'clock',     color: 'sky',   rank: 1 },
  medium: { label: 'בינוני', icon: 'clock',     color: 'lilac', rank: 2 },
  big:    { label: 'גדול',  icon: 'hourglass', color: 'rose',  rank: 3 },
};
const STATUS = {
  inbox:   { label: 'מלאי',         color: 'gray' },
  next:    { label: 'הבא בתור',     color: 'coral' },
  waiting: { label: 'ממתין',        color: 'peach' },
  someday: { label: 'מתישהו',       color: 'lilac' },
  never:   { label: 'כבר לא יקרה',  color: 'rose' },
  done:    { label: 'בוצע',         color: 'teal' },
};
const PROJECT_COLORS = ['#FF7B6B','#2FBFA7','#9B8CFF','#5BB8F5','#FFB25E','#F56BA0','#7BC96F','#E0B252'];

const PRAISES = [
  'איזה יופי!', 'כל הכבוד!', 'עוד ניצחון!', 'את מדהימה!', 'בום! בוצע!',
  'וואו, מתקדמים!', 'אלופה!', 'עוד אחת ירדה!', 'איזו מלכה!', 'זה הלך מהר!',
];

/* ---------- מצב ---------- */
let KEY = localStorage.getItem('tasks_key') || '';
let DATA = { projects: [], tasks: [], trainings: [], apps: [], app_items: [] };
let VIEW = localStorage.getItem('tasks_view') || 'now';
let NOW_FILTER = JSON.parse(localStorage.getItem('tasks_now_filter') || '{"context":"","energy":"","size":""}');
let OPEN_PROJECTS = new Set();
let EDITING = null;       // המשימה שנערכת בגיליון
let TOAST_TIMER = null;
let OFFLINE = false;      // אין רשת — עובדים מהמטמון המקומי
let SHOW_FINISHED_TRAININGS = false;
let OPEN_APPS = new Set();        // אילו כרטיסי אפליקציה פתוחים
let SHOW_DONE_ITEMS = new Set();  // באילו אפליקציות מוצגים גם הפריטים שבוצעו
let EXPANDED_PROMPTS = new Set(); // פרומפטים ארוכים שנפרשו במלואם
let SHOW_ORPHAN_ARCHIVE = false;  // ארכיון המשימות הישנות שאין להן פרויקט
let SHOW_DONE_APPS = false;       // האם להציג את האפליקציות שהושלמו
let SHOW_ORPHANS = false;         // האם לפתוח את רשימת המשימות בלי פרויקט אב
let SHOW_DONE_TASKS = new Set();  // באילו פרויקטים מוצגות גם המשימות שבוצעו
let SHOW_NEVER_TASKS = new Set(); // באילו פרויקטים מוצגות משימות "כבר לא יקרה"
let IDEAS_SEARCH = '';            // חיפוש חופשי ברעיונות ובפרומפטים
let SELECT_MODE = false;          // בחירה מרובה של משימות
let SELECTING = new Set();        // מזהי המשימות שנבחרו
let suppressTaskClick = false;    // אחרי לחיצה-ארוכה לא לפתוח את גיליון העריכה

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- API ---------- */
async function api(action, body = null) {
  const opts = {
    method: body ? 'POST' : 'GET',
    headers: { 'X-Key': KEY, 'Content-Type': 'application/json' },
  };
  if (body) opts.body = JSON.stringify(body);
  let res;
  try {
    res = await fetch(`${API}?action=${action}`, opts);
  } catch (err) {
    const e = new Error('offline');
    e.isNetwork = true;
    throw e;
  }
  if (res.status === 401) { logout(); throw new Error('unauthorized'); }
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'שגיאה');
  OFFLINE = false;
  return json;
}

function normalizeData(d) {
  d.projects = d.projects || [];
  d.tasks = d.tasks || [];
  d.trainings = d.trainings || [];
  d.apps = d.apps || [];
  d.app_items = d.app_items || [];
  d.courses = d.courses || [];
  d.settings = d.settings || {};
  return d;
}

async function reload() {
  DATA = normalizeData(await api('all'));
  saveCache();
  render();
}

/* ---------- אופליין: מטמון + תור סנכרון ---------- */
function saveCache() {
  try { localStorage.setItem('tasks_cache', JSON.stringify(DATA)); } catch (e) {}
}
function loadCache() {
  try { return JSON.parse(localStorage.getItem('tasks_cache') || 'null'); } catch (e) { return null; }
}

function pendingQueue() {
  try { return JSON.parse(localStorage.getItem('tasks_pending') || '[]'); } catch (e) { return []; }
}
function setPendingQueue(q) {
  localStorage.setItem('tasks_pending', JSON.stringify(q));
  updateOfflineBadge();
}
function queuePush(action, body) {
  const q = pendingQueue();
  q.push({ action, body, ts: Date.now() });
  setPendingQueue(q);
}

let FLUSHING = false;
/* פריטים שנכשלו מסיבה שאינה רשת נשמרים בצד ולא נזרקים — קודם הם נמחקו
   בשקט, וזה אבד תוכן. הם מוצגים בפאנל הסנכרון ואפשר לנסות שוב או להסיר. */
function failedQueue() {
  try { return JSON.parse(localStorage.getItem('tasks_failed') || '[]'); } catch (e) { return []; }
}
function setFailedQueue(q) {
  try { localStorage.setItem('tasks_failed', JSON.stringify(q)); } catch (e) {}
  updateOfflineBadge();
}

/** מסנכרן את התור. מחזיר סיכום כדי שהפאנל יוכל להציג מה בדיוק קרה. */
async function flushQueue(opts) {
  const verbose = opts && opts.verbose;
  if (FLUSHING) return { skipped: 'כבר מסנכרן' };
  let q = pendingQueue();
  if (!q.length) return { sent: 0, left: 0 };
  FLUSHING = true;
  let sent = 0, lastError = null, networkStop = false;
  const failed = failedQueue();
  try {
    while (q.length) {
      const item = q[0];
      try {
        await api(item.action, item.body);
        q.shift();
        setPendingQueue(q);
        sent++;
      } catch (e) {
        item.tries = (item.tries || 0) + 1;
        item.err = e.message || 'שגיאה';
        item.errAt = Date.now();
        if (e.isNetwork) {
          // אין רשת — עוצרים ומשאירים הכל בתור לניסיון הבא
          lastError = 'אין חיבור לשרת';
          networkStop = true;
          setPendingQueue(q);
          break;
        }
        // כשל אמיתי מהשרת: מעבירים לצד כדי שהתור יתקדם, אבל שומרים את התוכן
        lastError = item.err;
        failed.push(q.shift());
        setPendingQueue(q);
        setFailedQueue(failed);
      }
    }
    if (sent) { await reload(); }
    if (sent && !q.length && !verbose) toast('סונכרן! הכל נשמר בשרת');
    return { sent, left: q.length, failed: failed.length, lastError, networkStop };
  } finally {
    FLUSHING = false;
    updateOfflineBadge();
  }
}

function updateOfflineBadge() {
  const el = $('#offline-badge');
  if (!el) return;
  const pending = pendingQueue().length;
  const failed = failedQueue().length;
  if (OFFLINE || pending || failed) {
    el.classList.remove('hidden');
    el.classList.toggle('has-failed', failed > 0);
    const label = failed && !pending ? `${failed} לא נשמרו`
      : pending ? `ממתין לסנכרון (${pending}${failed ? '+' + failed : ''})`
      : 'אופליין';
    el.innerHTML = `${ic('cloudOff', 13)} ${label}`;
    el.title = 'לחיצה — לנסות לסנכרן שוב ולראות פרטים';
  } else {
    el.classList.add('hidden');
    el.classList.remove('has-failed');
  }
}

/* ---------- פאנל סנכרון ואבחון ---------- */

/** תיאור קריא של בקשה שמחכה בתור, כולל התוכן שנשמר בה. */
function describeQueued(item) {
  const b = item.body || {};
  const taskTitle = id => {
    const t = DATA.tasks.find(x => x.id == id);
    return t ? t.title : '#' + id;
  };
  const fieldNames = {
    notes: 'הערות', title: 'כותרת', due_date: 'תאריך יעד', status: 'סטטוס',
    context: 'הקשר', energy: 'אנרגיה', size: 'גודל', is_next: 'כוכב',
    project_id: 'פרויקט', followups: 'פעולות משלימות', done: 'בוצע',
    topic: 'נושא', place: 'מקום', audience: 'קהל', ideas: 'רעיונות',
    message: 'מסר', pay_amount: 'סכום', pay_process: 'תהליך תשלום',
    contact_name: 'איש קשר', body: 'תוכן', active_days: 'ימים',
  };
  const parts = [];
  Object.entries(b).forEach(([k, v]) => {
    if (['id', 'client_id', 'ops'].includes(k)) return;
    if (v === '' || v === null || v === undefined) return;
    const label = fieldNames[k] || k;
    parts.push(`${label}: ${String(v).slice(0, 300)}`);
  });
  let what;
  if (item.action === 'task_update') what = 'עדכון משימה — ' + taskTitle(b.id);
  else if (item.action === 'task_delete') what = 'מחיקת משימה — ' + taskTitle(b.id);
  else if (item.action === 'training_upsert') what = 'שמירת הדרכה' + (b.topic ? ' — ' + b.topic : '');
  else if (item.action === 'item_upsert') what = 'שמירת שורת רעיון';
  else if (item.action === 'ops') what = `אצווה של ${(b.ops || []).length} פעולות`;
  else what = item.action;
  return { what, detail: parts.join(' · '), when: item.ts ? timeAgo(new Date(item.ts).toISOString().slice(0, 19).replace('T', ' ')) : '' };
}

async function openSyncModal() {
  const render_ = (summary) => {
    const q = pendingQueue(), f = failedQueue();
    const drafts = Object.keys(localStorage).filter(k => k.startsWith('tasks_formdraft_'));
    const rowFor = (item, i, kind) => {
      const d = describeQueued(item);
      return `
      <div class="sync-row ${kind}">
        <div class="sync-main">
          <div class="sync-what">${esc(d.what)}</div>
          ${d.detail ? `<div class="sync-detail">${esc(d.detail)}</div>` : ''}
          <div class="sync-meta">
            ${d.when ? esc(d.when) : ''}
            ${item.tries ? ` · ${item.tries} נסיונות` : ''}
            ${item.err ? ` · <span class="sync-err">${esc(item.err)}</span>` : ''}
          </div>
        </div>
        <button class="icon-btn" data-sync-copy="${kind}:${i}" title="העתקת התוכן">${ic('copy', 15)}</button>
        <button class="icon-btn" data-sync-drop="${kind}:${i}" title="להסיר מהתור">${ic('x', 15)}</button>
      </div>`;
    };
    openModal(`
      <h3>${ic('refresh', 20)} סנכרון</h3>
      ${summary ? `<div class="sync-summary ${summary.ok ? 'ok' : 'bad'}">${esc(summary.text)}</div>` : ''}
      ${!q.length && !f.length ? `
        <div class="gs-hint">${ic('check', 34)}<p>הכל מסונכרן — אין מה שממתין</p></div>` : ''}
      ${q.length ? `
        <div class="sheet-section">${ic('cloudOff', 15)} ממתין לשליחה (${q.length})</div>
        ${q.map((it, i) => rowFor(it, i, 'pending')).join('')}` : ''}
      ${f.length ? `
        <div class="sheet-section">${ic('x', 15)} נכשלו (${f.length})</div>
        <p style="color:var(--ink-soft);font-size:.83rem;margin-bottom:8px">התוכן נשמר כאן כדי שלא ילך לאיבוד. אפשר להעתיק אותו, לנסות שוב, או להסיר.</p>
        ${f.map((it, i) => rowFor(it, i, 'failed')).join('')}` : ''}
      ${drafts.length ? `
        <div class="sheet-section">${ic('pencil', 15)} טיוטות מקומיות (${drafts.length})</div>
        <p style="color:var(--ink-soft);font-size:.83rem">יש טופס עם תוכן שלא נשמר. פתיחת אותה משימה או הדרכה תציע לשחזר אותו.</p>` : ''}
      <div class="sheet-actions">
        <button class="btn btn-primary" id="sync-retry" style="flex:1">${ic('refresh', 16)} לנסות לסנכרן עכשיו</button>
        <button class="btn btn-ghost" id="sync-close">סגירה</button>
      </div>`);

    $('#sync-close').onclick = closeModal;
    $('#sync-retry').onclick = async () => {
      $('#sync-retry').textContent = 'מסנכרן...';
      const before = pendingQueue().length;
      const res = await flushQueue({ verbose: true });
      let text, ok = false;
      if (res.skipped) text = 'סנכרון כבר רץ ברקע, רגע אחד';
      else if (res.sent && !res.left) { text = `נשלחו ${res.sent} — הכל מסונכרן`; ok = true; }
      else if (res.sent) text = `נשלחו ${res.sent}, נשארו ${res.left}. ${res.lastError || ''}`;
      else if (res.networkStop) text = 'השרת לא עונה. ' + (res.lastError || '');
      else if (res.lastError) text = 'השרת דחה את הבקשה: ' + res.lastError;
      else if (!before) { text = 'אין מה לסנכרן'; ok = true; }
      else text = 'לא נשלח כלום';
      render_({ text, ok });
    };
    $$('#modal [data-sync-copy]').forEach(b => b.onclick = () => {
      const [kind, i] = b.dataset.syncCopy.split(':');
      const list = kind === 'pending' ? pendingQueue() : failedQueue();
      const item = list[+i];
      const d = describeQueued(item);
      copyText(d.what + '\n' + d.detail);
    });
    $$('#modal [data-sync-drop]').forEach(b => b.onclick = () => {
      const [kind, i] = b.dataset.syncDrop.split(':');
      if (kind === 'pending') { const l = pendingQueue(); l.splice(+i, 1); setPendingQueue(l); }
      else { const l = failedQueue(); l.splice(+i, 1); setFailedQueue(l); }
      render_();
    });
  };
  render_();
  // מנסים מיד — הרי בשביל זה נכנסים לכאן
  $('#sync-retry').click();
}

/* ---------- זמנים ---------- */
function parseUTC(s) { return s ? new Date(s.replace(' ', 'T') + 'Z') : null; }
function localDateStr(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function todayStr() { return localDateStr(new Date()); }

function weekStart() {
  // השבוע נספר משישי עד חמישי — חגיגת הנצחונות של יום חמישי
  const d = new Date();
  const back = (d.getDay() - 5 + 7) % 7;
  d.setDate(d.getDate() - back);
  d.setHours(0, 0, 0, 0);
  return d;
}

const DAY_NAMES = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
const DAY_SHORT = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'];
function dayLabel(dateStr) {
  const today = todayStr();
  const d = new Date(dateStr + 'T12:00:00');
  const diff = Math.round((new Date(today + 'T12:00:00') - d) / 86400000);
  if (diff === 0) return 'היום';
  if (diff === 1) return 'אתמול';
  const name = 'יום ' + DAY_NAMES[d.getDay()];
  if (diff < 7) return name;
  return `${name} · ${d.getDate()}.${d.getMonth() + 1}`;
}

function timeAgo(s) {
  const d = parseUTC(s);
  if (!d) return '';
  const mins = Math.round((Date.now() - d) / 60000);
  if (mins < 2) return 'הרגע';
  if (mins < 60) return `לפני ${mins} דקות`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return hrs === 1 ? 'לפני שעה' : `לפני ${hrs} שעות`;
  const days = Math.round(hrs / 24);
  return days === 1 ? 'אתמול' : `לפני ${days} ימים`;
}

/* ---------- עזרי נתונים ---------- */
function projectOf(t) { return DATA.projects.find(p => p.id == t.project_id) || null; }
/* פרויקט במצב רעיון / כבר-לא-יקרה / הושלם — המשימות שלו לא עולות ל״עכשיו״ ול״הכל״.
   מגיעים אליהן רק מתוך כרטיס הפרויקט. */
function projectHidesLists(p) {
  return p && ['idea', 'never', 'done', 'archived'].includes(p.status);
}
function liveProjects() {
  return DATA.projects.filter(p => ['active', 'someday', 'idea'].includes(p.status));
}
function openTasks() {
  // 'draft' = נקלט אוטומטית וממתין לאישור — לא נחשב משימה פעילה עד שמאשרים
  return DATA.tasks.filter(t => {
    if (['done', 'dropped', 'draft', 'never'].includes(t.status)) return false;
    if (projectHidesLists(projectOf(t))) return false;
    return true;
  });
}
function draftTasks() { return DATA.tasks.filter(t => t.status === 'draft'); }
function isSnoozed(t) {
  return t.snoozed_until && parseUTC(t.snoozed_until) > new Date();
}

/* משימה שעברו שבועיים מאז שנוצרה יורדת מ"עכשיו" — היא לא באמת "עכשיו" יותר.
   היא נשארת בפרויקט שלה; אם אין לה פרויקט היא נאספת לארכיון בלשונית פרויקטים.
   כוכב עוקף את זה, כי כוכב = "כן, דווקא עכשיו". */
const STALE_DAYS = 14;
function taskAgeDays(t) {
  const d = parseUTC(t.created_at);
  return d ? Math.floor((Date.now() - d.getTime()) / 86400000) : 0;
}
function isStale(t) { return taskAgeDays(t) >= STALE_DAYS; }
/* ניסוח בעברית תקינה גם ביחיד — "משימה אחת ישנה" ולא "1 משימות ישנות" */
const stalePhrase = {
  badge: n => n === 1 ? 'משימה אחת ישנה משבועיים' : `${n} משימות ישנות משבועיים`,
  waiting: n => n === 1
    ? 'משימה אחת ישנה מחכה בפרויקט שלה'
    : `${n} משימות ישנות מחכות בפרויקטים שלהן`,
  archive: n => n === 1
    ? 'משימה אחת שעברה שבועיים ולא קרתה'
    : `${n} משימות שעברו שבועיים ולא קרו`,
};
function staleOrphans() {
  return openTasks().filter(t => !t.project_id && isStale(t) && t.is_next != 1);
}
function doneTasks() {
  return DATA.tasks.filter(t => t.status === 'done' && t.completed_at)
    .sort((a, b) => b.completed_at.localeCompare(a.completed_at));
}

/* ---------- כניסה ---------- */
function logout() {
  KEY = '';
  localStorage.removeItem('tasks_key');
  $('#app').classList.add('hidden');
  showLogin();
}

function showLogin() {
  $('#login-screen').classList.remove('hidden');
  $('#login-logo').innerHTML = ic('sparkles', 48);
  $('#login-password').focus();
}

async function tryLogin(pw) {
  KEY = pw;
  try {
    DATA = normalizeData(await api('all'));
    saveCache();
    localStorage.setItem('tasks_key', KEY);
    $('#login-screen').classList.add('hidden');
    $('#app').classList.remove('hidden');
    render();
    return true;
  } catch (e) {
    KEY = '';
    return false;
  }
}

/* ---------- ניווט ---------- */
const VIEWS = [
  { id: 'now',       label: 'עכשיו',    icon: 'sparkles' },
  { id: 'projects',  label: 'פרויקטים', icon: 'folder' },
  { id: 'all',       label: 'הכל',      icon: 'listTodo' },
  { id: 'ideas',     label: 'רעיונות',  icon: 'lightbulb' },
  { id: 'trainings', label: 'הדרכות',   icon: 'presentation' },
];
// עמוד נפרד (diet.html), לא תצוגה פנימית — לכן קישור ולא כפתור. הנצחונות עברו להגדרות.
const DIET_NAV = { href: 'diet.html', label: 'דיאטה', icon: 'apple' };

function renderNav() {
  const pending = draftTasks().length;
  // "לאישור" מופיע בניווט רק כשיש משהו שממתין — אחרת הוא סתם תופס מקום
  const views = pending
    ? [...VIEWS.slice(0, 3), { id: 'review', label: 'לאישור', icon: 'inbox', badge: pending }, ...VIEWS.slice(3)]
    : VIEWS;
  const html = views.map(v => `
    <button class="nav-item ${VIEW === v.id ? 'active' : ''}" data-view="${v.id}">
      ${ic(v.icon, 22)}<span>${v.label}</span>
      ${v.badge ? `<span class="nav-badge">${v.badge}</span>` : ''}
    </button>`).join('');
  const dietLink = `<a class="nav-item" href="${DIET_NAV.href}">${ic(DIET_NAV.icon, 22)}<span>${DIET_NAV.label}</span></a>`;
  $('#bottomnav').innerHTML = html + dietLink;
  $('#topnav').innerHTML = html + dietLink;
  $$('.nav-item[data-view]').forEach(b => b.onclick = () => {
    VIEW = b.dataset.view;
    localStorage.setItem('tasks_view', VIEW);
    render();
  });
}

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return 'לילה טוב';
  if (h < 12) return 'בוקר טוב';
  if (h < 17) return 'צהריים טובים';
  if (h < 21) return 'ערב טוב';
  return 'לילה טוב';
}

/* ---------- רינדור ראשי ---------- */
function render() {
  $('#greeting').textContent = greeting();
  renderNav();
  closeDeferPop();
  const main = $('#main');
  if (VIEW === 'now') main.innerHTML = renderNow();
  else if (VIEW === 'projects') main.innerHTML = renderProjects();
  else if (VIEW === 'all') main.innerHTML = renderAll();
  else if (VIEW === 'ideas') main.innerHTML = renderIdeas();
  else if (VIEW === 'review') main.innerHTML = renderReview();
  else if (VIEW === 'trainings') main.innerHTML = renderTrainings();
  else if (VIEW === 'wins') main.innerHTML = renderWins();
  bindMain();
  if (VIEW === 'ideas') bindIdeas();
  if (VIEW === 'review') bindReview();
  updateOfflineBadge();
  syncBulkBar();
}

/* ---------- כרטיס משימה ---------- */
function taskTags(t, { withProject = true } = {}) {
  const project = [];
  const rest = [];
  const p = withProject ? projectOf(t) : null;
  if (p) project.push(`<span class="tag t-gray" style="background:${p.color}22;color:${p.color}">${ic('folder', 11)}${esc(p.name)}</span>`);
  if (t.context && CONTEXTS[t.context]) {
    const c = CONTEXTS[t.context];
    rest.push(`<span class="tag t-${c.color}">${ic(c.icon, 11)}${c.label}</span>`);
  }
  if (t.energy && ENERGY[t.energy]) {
    const e = ENERGY[t.energy];
    rest.push(`<span class="tag t-${e.color}">${ic(e.icon, 11)}${e.short}</span>`);
  }
  if (t.size && SIZE[t.size]) {
    const s = SIZE[t.size];
    rest.push(`<span class="tag t-${s.color}">${ic(s.icon, 11)}${s.label}</span>`);
  }
  if (t.due_date) {
    const overdue = t.due_date < todayStr();
    rest.push(`<span class="tag ${overdue ? 't-coral' : 't-gray'}">${ic('calendar', 11)}${dayLabel(t.due_date)}</span>`);
  }
  if (isSnoozed(t)) rest.push(`<span class="tag t-lilac">${ic('moon', 11)}נדחה</span>`);
  if (t.status === 'waiting') rest.push(`<span class="tag t-peach">${ic('hourglass', 11)}ממתין</span>`);
  if (t.status === 'someday') rest.push(`<span class="tag t-lilac">${ic('cloudSun', 11)}מתישהו</span>`);
  if (t.status === 'never') rest.push(`<span class="tag t-rose">${ic('ban', 11)}כבר לא יקרה</span>`);
  if (!project.length) return rest.join('');
  if (!rest.length) return project.join('');
  return project.join('') + '<span class="tag-sep" aria-hidden="true">|</span>' + rest.join('');
}

function taskCard(t, { defer = false, withProject = true } = {}) {
  const tags = taskTags(t, { withProject });
  const selected = SELECTING.has(+t.id) ? ' selected' : '';
  return `
  <div class="task-card${selected}" data-task="${t.id}">
    <button class="check-circle" data-complete="${t.id}" title="בוצע!">${ic('check', 16)}</button>
    <div class="task-body" data-edit="${t.id}">
      <div class="task-title">${esc(t.title)}</div>
      ${t.notes ? `<div class="task-notes">${esc(t.notes)}</div>` : ''}
      ${tags ? `<div class="task-tags">${tags}</div>` : ''}
    </div>
    <div class="task-side">
      <button class="star-btn ${t.is_next == 1 ? 'on' : ''}" data-star="${t.id}" title="המשימה הבאה">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="${t.is_next == 1 ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>'}</svg>
      </button>
      ${defer ? `<button class="defer-btn" data-defer="${t.id}" title="לא מתאים עכשיו">${ic('moon', 20)}</button>` : ''}
    </div>
  </div>`;
}

/* ---------- תצוגת עכשיו ---------- */
/* פרויקט יכול להיות מוגדר לימים מסוימים. בשאר הימים המשימות שלו לא מוצגות
   ב"עכשיו" — כדי שהמסך יראה רק מה שרלוונטי היום. */
function projectActiveToday(t) {
  const p = projectOf(t);
  if (!p || !p.active_days) return true;
  const days = String(p.active_days).split(',').map(s => s.trim()).filter(s => s !== '');
  if (!days.length) return true;
  return days.includes(String(new Date().getDay()));
}

function nowMatches(t) {
  if (['done', 'dropped', 'draft', 'someday', 'waiting', 'never'].includes(t.status)) return false;
  if (isSnoozed(t)) return false;
  const p = projectOf(t);
  if (projectHidesLists(p)) return false;
  // כוכב = "ממש לעכשיו", ולכן עוקף את סינון הימים ואת הסינון הידני — אבל לא פרויקט-רעיון
  if (t.is_next == 1) return true;
  if (isStale(t)) return false;
  if (!projectActiveToday(t)) return false;
  const f = NOW_FILTER;
  if (f.context && t.context && t.context !== f.context) return false;
  if (f.energy && t.energy && ENERGY[t.energy].rank > ENERGY[f.energy].rank) return false;
  if (f.size && t.size && SIZE[t.size].rank > SIZE[f.size].rank) return false;
  return true;
}

function renderNow() {
  const f = NOW_FILTER;
  const chip = (group, val, label, icon, color) => `
    <button class="chip c-${color} ${f[group] === val ? 'on' : ''}" data-filter="${group}" data-val="${val}">
      ${ic(icon, 14)}${label}
    </button>`;

  const byPriority = (a, b) =>
    ((a.due_date || '9999') > (b.due_date || '9999') ? 1 : (a.due_date || '9999') < (b.due_date || '9999') ? -1 : 0) ||
    ((SIZE[a.size]?.rank || 2) - (SIZE[b.size]?.rank || 2)) ||
    (a.id - b.id);

  const open = openTasks();
  const tasks = open.filter(nowMatches).sort(byPriority);
  const pinned = tasks.filter(t => t.is_next == 1);
  const rest = tasks.filter(t => t.is_next != 1);
  // כמה הוסתרו ולמה — כדי שלא תהיה תחושה שדברים נעלמו בלי סיבה
  const live = open.filter(t =>
    t.is_next != 1 && !isSnoozed(t) &&
    !['done', 'dropped', 'draft', 'someday', 'waiting', 'never'].includes(t.status) &&
    !projectHidesLists(projectOf(t)));
  const hiddenStale = live.filter(isStale).length;
  const hiddenByDay = live.filter(t => !isStale(t) && !projectActiveToday(t)).length;

  const filtersOn = f.context || f.energy || f.size;

  // רצועת ההדרכה הקרובה מופיעה רק כשהיא באמת קרובה — עד 10 ימים קדימה.
  // רחוק מזה זה רק רעש; הרשימה המלאה תמיד בתצוגת "הדרכות".
  const nt0 = nextUpcomingTraining();
  const nt = (nt0 && daysUntil(nt0.date) <= 10) ? nt0 : null;
  const trainingStrip = nt ? `
    <button class="training-strip" id="goto-trainings">
      ${ic('presentation', 18)}
      <span class="strip-main">${esc(nt.topic || nt.place || 'הדרכה')}</span>
      <span class="strip-when">${trainingDateLabel(nt)} · ${untilLabel(nt.date)}</span>
    </button>` : '';

  return `
  ${trainingStrip}
  <div class="now-hero">
    <h2>${ic('sparkles', 20)} מה מתאים לי עכשיו?</h2>
    <div class="filter-row">
      <span class="filter-label">איפה אני</span>
      ${Object.entries(CONTEXTS).map(([k, c]) => chip('context', k, c.label, c.icon, c.color)).join('')}
    </div>
    <div class="filter-row">
      <span class="filter-label">אנרגיה</span>
      ${Object.entries(ENERGY).map(([k, e]) => chip('energy', k, e.short, e.icon, e.color)).join('')}
    </div>
    <div class="filter-row">
      <span class="filter-label">יש לי כוח ל...</span>
      ${Object.entries(SIZE).map(([k, s]) => chip('size', k, s.label, s.icon, s.color)).join('')}
    </div>
  </div>

  ${pinned.length ? `
    <div class="section-title pinned-title">${ic('star', 18)} ממש לעכשיו <span class="count">${pinned.length}</span></div>
    <div class="task-list pinned-list">${pinned.map(t => taskCard(t, { defer: true })).join('')}</div>
  ` : ''}

  ${rest.length ? `
    <div class="section-title">${filtersOn ? 'מתאים לך עכשיו' : 'כל מה שפתוח'} <span class="count">${rest.length}</span>${hiddenByDay ? `<span class="tag t-gray">${ic('calendar', 11)}${hiddenByDay} מוסתרות לפי ימי הפרויקט</span>` : ''}${hiddenStale ? `<button class="tag t-gray tag-btn" id="goto-stale" title="בפרויקטים שלהן, או בארכיון משימות ללא פרויקט">${ic('hourglass', 11)}${stalePhrase.badge(hiddenStale)}</button>` : ''}</div>
    <div class="task-list">${rest.map(t => taskCard(t, { defer: true })).join('')}</div>
  ` : (pinned.length ? '' : `
    <div class="empty-state">
      ${ic('coffee', 44)}
      <p>אין כלום שמתאים לסינון הזה</p>
      <p class="sub">אולי זה הזמן להפסקת קפה? מגיע לך</p>
      ${hiddenStale ? `
        <button class="btn btn-ghost" id="goto-stale">
          ${ic('hourglass', 15)} ${stalePhrase.waiting(hiddenStale)}
        </button>` : ''}
    </div>
  `)}`;
}

/* ---------- כרטיס פרויקט (משותף לפרויקטים ולרעיונות) ---------- */
function projectCard(p) {
  const tasks = DATA.tasks.filter(t => t.project_id == p.id && !['dropped', 'draft'].includes(t.status));
  const open = tasks.filter(t => t.status !== 'done' && t.status !== 'never');
  const neverList = tasks.filter(t => t.status === 'never');
  const doneList = tasks.filter(t => t.status === 'done')
    .sort((a, b) => String(b.completed_at || '').localeCompare(String(a.completed_at || '')));
  const done = doneList.length;
  const pct = tasks.length ? Math.round(done / tasks.length * 100) : 0;
  const isOpen = OPEN_PROJECTS.has(p.id);
  const next = open.find(t => t.is_next == 1);
  const pDays = String(p.active_days || '').split(',').map(s => s.trim()).filter(s => s !== '');
  const pActiveToday = !pDays.length || pDays.includes(String(new Date().getDay()));
  const isIdea = p.status === 'idea';
  return `
  <div class="card project-card ${isOpen ? 'open' : ''} ${isIdea ? 'is-idea' : ''}" data-project-card="${p.id}">
    <div class="project-head" data-toggle-project="${p.id}">
      <span class="project-dot" style="background:${p.color || '#C3C0D2'}"></span>
      <div style="flex:1;min-width:0">
        <div class="project-name">${esc(p.name)}</div>
        <div class="project-meta">
          ${isIdea ? `<span class="tag t-peach">${ic('lightbulb', 10)}רעיון</span> · ` : ''}
          ${p.status === 'never' ? `<span class="tag t-rose">${ic('ban', 10)}כבר לא יקרה</span> · ` : ''}
          ${open.length ? `${open.length} פתוחות` : (neverList.length ? 'אין פתוחות' : 'הכל בוצע!')} · ${done}/${tasks.length}
          ${pDays.length ? ` · <span class="days-badge${pActiveToday ? ' today' : ''}">${ic('calendar', 10)}${pDays.map(d => DAY_SHORT[+d]).join(' ')}</span>` : ''}
        </div>
      </div>
      <button class="icon-btn" data-edit-project="${p.id}" title="עריכה" style="width:34px;height:34px;box-shadow:none;background:transparent">${ic('pencil', 16)}</button>
      <span class="project-chevron">${ic('chevronDown', 20)}</span>
    </div>
    <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    ${!isOpen && next ? `<div style="margin-top:10px"><span class="tag t-peach">${ic('star', 11)}הבא: ${esc(next.title)}</span></div>` : ''}
    ${isOpen ? `
      <div class="project-tasks">
        ${open.map(t => taskCard(t, { withProject: false })).join('') || '<div class="empty-state" style="padding:16px"><p class="sub">אין משימות פתוחות</p></div>'}
      </div>
      <div class="project-add">
        <input type="text" placeholder="משימה חדשה לפרויקט..." data-project-input="${p.id}">
        <button class="btn btn-ghost" data-project-addbtn="${p.id}">${ic('plus', 18)}</button>
      </div>
      ${neverList.length ? `
        <button class="done-toggle" data-toggle-pnever="${p.id}">
          ${ic('chevronDown', 15)} כבר לא יקרה <span class="count">${neverList.length}</span>
        </button>
        ${SHOW_NEVER_TASKS.has(p.id) ? `
          <div class="project-tasks done-list">
            ${neverList.map(t => `
              <div class="win-card">
                <span class="win-check" style="background:var(--rose-soft);color:#D14383">${ic('ban', 16)}</span>
                <span class="win-title">${esc(t.title)}</span>
                <button class="win-undo" data-edit="${t.id}" title="עריכה">${ic('pencil', 15)}</button>
              </div>`).join('')}
          </div>` : ''}
      ` : ''}
      ${doneList.length ? `
        <button class="done-toggle" data-toggle-pdone="${p.id}">
          ${ic('chevronDown', 15)} בוצעו <span class="count">${doneList.length}</span>
        </button>
        ${SHOW_DONE_TASKS.has(p.id) ? `
          <div class="project-tasks done-list">
            ${doneList.map(t => {
              const d = parseUTC(t.completed_at);
              return `
              <div class="win-card">
                <span class="win-check">${ic('check', 16)}</span>
                <span class="win-title done-text">${esc(t.title)}</span>
                ${d ? `<span class="win-time">${dayLabel(localDateStr(d))}</span>` : ''}
                <button class="win-undo" data-reopen="${t.id}" title="החזרה לרשימה">${ic('rotateCcw', 15)}</button>
              </div>`;
            }).join('')}
          </div>` : ''}
      ` : ''}
    ` : ''}
  </div>`;
}

/* ---------- ארכיון משימות ללא פרויקט ----------
   משימות ישנות שאין להן פרויקט אב לא נעלמות — הן נאספות לכאן, ואפשר לשייך
   אותן לפרויקט מתוך הרשימה או לפתוח אותן לעריכה. */
function orphanArchiveCard() {
  const list = staleOrphans().sort((a, b) => taskAgeDays(b) - taskAgeDays(a));
  if (!list.length) return '';
  const isOpen = SHOW_ORPHAN_ARCHIVE;
  return `
  <div class="card project-card archive-card ${isOpen ? 'open' : ''}">
    <div class="project-head" data-toggle-archive="1">
      <span class="project-dot" style="background:var(--ink-faint)"></span>
      <div style="flex:1;min-width:0">
        <div class="project-name">${ic('archive', 15)} ארכיון משימות ללא פרויקט</div>
        <div class="project-meta">
          ${stalePhrase.archive(list.length)} · לחטט כשבא לך
        </div>
      </div>
      <span class="project-chevron">${ic('chevronDown', 20)}</span>
    </div>
    ${isOpen ? `
      <div class="orphan-list" style="margin-top:12px">
        ${list.map(t => `
          <div class="card orphan-row" data-orphan="${t.id}">
            <div class="orphan-main" data-edit="${t.id}">
              <div class="task-title">${esc(t.title)}</div>
              <div class="task-tags">
                <span class="tag t-gray">${ic('hourglass', 11)}${taskAgeDays(t)} ימים</span>
                ${taskTags(t, { withProject: false })}
              </div>
            </div>
            <select class="orphan-pick" data-adopt="${t.id}">
              <option value="">— לשייך לפרויקט —</option>
              ${liveProjects().map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}
            </select>
          </div>`).join('')}
      </div>` : ''}
  </div>`;
}

/* ---------- תצוגת פרויקטים ---------- */
function renderProjects() {
  const active = DATA.projects.filter(p => p.status === 'active');
  const someday = DATA.projects.filter(p => p.status === 'someday');
  const never = DATA.projects.filter(p => p.status === 'never');

  return `
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
    <div class="section-title" style="margin:0">${ic('folder', 20)} הפרויקטים שלי <span class="count">${active.length}</span></div>
    <button class="btn btn-ghost" id="btn-new-project">${ic('plus', 16)} פרויקט</button>
  </div>
  <div class="projects-grid">${active.map(projectCard).join('')}</div>
  ${active.length === 0 ? `<div class="empty-state">${ic('folder', 44)}<p>עוד אין פרויקטים</p><p class="sub">התחילי עם אחד קטן · רעיון עובר ללשונית רעיונות</p></div>` : ''}
  ${someday.length ? `
    <div class="section-title">${ic('cloudSun', 18)} מתישהו / אולי <span class="count">${someday.length}</span></div>
    <div class="projects-grid">${someday.map(projectCard).join('')}</div>
  ` : ''}
  ${never.length ? `
    <div class="section-title">${ic('ban', 18)} כבר לא יקרה <span class="count">${never.length}</span></div>
    <div class="projects-grid">${never.map(projectCard).join('')}</div>
  ` : ''}
  ${orphanArchiveCard()}`;
}

/* ---------- תצוגת הכל ---------- */
function renderAll() {
  const open = openTasks();
  // משימות יתומות — נכנסו בדרכים שונות בלי פרויקט אב
  const orphans = open.filter(t => !t.project_id);
  const groups = [
    ['next',    'הבא בתור',  'star'],
    ['inbox',   'מלאי',      'inbox'],
    ['waiting', 'ממתין למישהו', 'hourglass'],
    ['someday', 'מתישהו / אולי', 'cloudSun'],
    ['never',   'כבר לא יקרה',  'ban'],
  ];
  return `
  <div class="quick-add">
    <input type="text" id="quick-input" placeholder="מה צריך לעשות? הקלידי והקישי אנטר...">
    <button class="btn btn-primary" id="quick-btn" title="הוספה">${ic('plus', 22)}</button>
    <button class="btn btn-ghost" id="btn-paste" title="הדבקת רשימה">${ic('clipboard', 20)}</button>
  </div>
  ${orphans.length ? `
    <button class="section-title orphan-toggle" id="toggle-orphans">
      ${ic(SHOW_ORPHANS ? 'chevronDown' : 'folder', 18)} בלי פרויקט אב <span class="count">${orphans.length}</span>
      <span class="tag t-peach">${ic('cornerDownLeft', 11)}לשייך</span>
    </button>
    ${SHOW_ORPHANS ? `
      <div class="orphan-list">
        ${orphans.map(t => `
          <div class="card orphan-row" data-orphan="${t.id}">
            <div class="orphan-main" data-edit="${t.id}">
              <div class="task-title">${esc(t.title)}</div>
              ${taskTags(t, { withProject: false }) ? `<div class="task-tags">${taskTags(t, { withProject: false })}</div>` : ''}
            </div>
            <select class="orphan-pick" data-adopt="${t.id}">
              <option value="">— לשייך לפרויקט —</option>
              ${liveProjects()
                .map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('')}
            </select>
          </div>`).join('')}
      </div>` : ''}
  ` : ''}
  ${groups.map(([st, label, icon]) => {
    const list = st === 'never'
      ? DATA.tasks.filter(t => t.status === 'never' && !projectHidesLists(projectOf(t)))
      : open.filter(t => t.status === st);
    if (!list.length) return '';
    return `
      <div class="section-title">${ic(icon, 18)} ${label} <span class="count">${list.length}</span></div>
      <div class="task-list">${list.map(t => taskCard(t)).join('')}</div>`;
  }).join('')}
  ${open.length === 0 ? `<div class="empty-state">${ic('smile', 44)}<p>הכל נקי!</p><p class="sub">הוסיפי משימה או פשוט תיהני מהרגע</p></div>` : ''}`;
}

/* ---------- הדרכות ---------- */
function trainingsList() { return DATA.trainings || []; }
function isTempTraining(t) { return String(t.id).startsWith('tmp'); }
function trainingRef(t) {
  const ref = {};
  if (!isTempTraining(t)) ref.id = t.id;
  if (t.client_id) ref.client_id = t.client_id;
  return ref;
}

function daysUntil(dateStr) {
  return Math.round((new Date(dateStr + 'T12:00:00') - new Date(todayStr() + 'T12:00:00')) / 86400000);
}
function untilLabel(dateStr) {
  const d = daysUntil(dateStr);
  if (d === 0) return 'היום!';
  if (d === 1) return 'מחר';
  if (d === 2) return 'מחרתיים';
  return `בעוד ${d} ימים`;
}
function trainingDateLabel(t) {
  if (!t.date) return 'בלי תאריך עדיין';
  const d = new Date(t.date + 'T12:00:00');
  let s = `יום ${DAY_NAMES[d.getDay()]} · ${d.getDate()}.${d.getMonth() + 1}`;
  if (t.time_from) s += ` · ‎${t.time_from}${t.time_to ? '–' + t.time_to : ''}‎`;   // סימני כיוון: בלעדיהם טווח שעות מתהפך ב-RTL (21:30–20:00)
  return s;
}

function nextUpcomingTraining() {
  const today = todayStr();
  return trainingsList()
    .filter(t => t.date && t.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))[0] || null;
}

/* פעולות משלימות: רשימה גמישה לכל הדרכה (JSON בשדה followups). שלושת השדות
   הישנים fu_* משמשים רק כנפילה לרשומות שנשמרו לפני השינוי. */
const FU_DEFAULTS = ['לשלוח הקלטה', 'קבוצת וואטסאפ מלווה', 'עם מה יוצאים מהמפגש'];
const FU_LEGACY_COLS = ['fu_recording', 'fu_whatsapp', 'fu_takeaways'];

function fuIcon(label) {
  const s = String(label);
  if (/הקלט|סרטון|וידאו/.test(s)) return 'mic';
  if (/וואטסאפ|וצאפ|ווצאפ|קבוצ/.test(s)) return 'messageCircle';
  if (/מייל|מיל|לשלוח/.test(s)) return 'send';
  if (/תשלום|חשבונית|כספ/.test(s)) return 'banknote';
  if (/מצגת|חומר/.test(s)) return 'monitor';
  return 'gift';
}

function fuList(t) {
  if (t && t.followups) {
    try {
      const l = JSON.parse(t.followups);
      if (Array.isArray(l)) return l.filter(f => f && String(f.label || '').trim());
    } catch (e) { /* JSON פגום — ניפול לברירת המחדל */ }
  }
  return FU_DEFAULTS.map((label, i) => ({ label, done: (t && t[FU_LEGACY_COLS[i]] == 1) ? 1 : 0 }));
}
const fuEncode = list => JSON.stringify(list.filter(f => String(f.label || '').trim()));

const TMODE = {
  physical: { label: 'פיזי',     icon: 'mapPin',  color: 'sky' },
  online:   { label: 'מקוון',    icon: 'monitor', color: 'lilac' },
  hybrid:   { label: 'היברידי',  icon: 'refresh', color: 'teal' },
};
// א-סינכרוני קיים רק בפריטי השתלמות (לא כאפשרות בטופס ההדרכה) — צבע כתום וכרטיס מובחן
const TMODE_ANY = { ...TMODE, async: { label: 'א-סינכרוני', icon: 'clock', color: 'peach' } };

/* בניית קישור "הוספה ליומן גוגל" עם האירוע מוכן מראש */
function gcalUrl(t) {
  if (!t.date) return null;
  const pad = n => String(n).padStart(2, '0');
  const compact = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  let dates;
  if (t.time_from) {
    const clean = s => s.replace(':', '');
    const from = `${t.date.replace(/-/g, '')}T${clean(t.time_from)}00`;
    const toH = t.time_to ? clean(t.time_to) : pad(parseInt(t.time_from, 10) + 2) + '00';
    const to = `${t.date.replace(/-/g, '')}T${toH}00`;
    dates = `${from}/${to}`;
    // ctz מבטיח שהשעה תתפרש כשעון ישראל
  } else {
    const d0 = new Date(t.date + 'T12:00:00');
    const d1 = new Date(d0); d1.setDate(d1.getDate() + 1);
    dates = `${compact(d0)}/${compact(d1)}`;
  }
  const mode = TMODE[t.mode]?.label;
  const details = [
    mode && `אופן: ${mode}`,
    (t.contact_name || t.contact_phone) && `איש קשר: ${[t.contact_name, t.contact_phone].filter(Boolean).join(' · ')}`,
    t.people_count && `משתתפים: ${t.people_count}`,
    t.message && `מסר: ${t.message}`,
    t.slides_url && `מצגת: ${t.slides_url}`,
    t.recording_url && `הקלטה: ${t.recording_url}`,
  ].filter(Boolean).join('\n');
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: (mode ? `[${mode}] ` : '') + (t.topic || 'הדרכה'),
    dates,
    ctz: 'Asia/Jerusalem',
  });
  if (t.place) p.set('location', t.place);
  if (details) p.set('details', details);
  return 'https://calendar.google.com/calendar/render?' + p.toString();
}

function trainingCard(t, { finished = false } = {}) {
  const contact = [t.contact_name, t.contact_role].filter(Boolean).join(' · ');
  const course = courseOf(t);
  return `
  <div class="card training-card ${t.mode === 'async' ? 'is-async' : ''}" data-tedit="${t.id}">
    <div class="training-head">
      <div style="flex:1;min-width:0">
        <div class="training-topic">${esc(t.topic || t.place || 'הדרכה חדשה')}</div>
        <div class="training-meta">
          ${course ? `<button type="button" class="tag t-lilac tag-btn" data-course-open="ov" data-course="${course.id}" title="לעמוד ההשתלמות">${ic('graduationCap', 11)}${esc(course.name)}${course.number ? ` · מס' ${esc(course.number)}` : ''}</button>` : ''}
          ${t.mode && TMODE_ANY[t.mode] ? `<span class="tag t-${TMODE_ANY[t.mode].color}">${ic(TMODE_ANY[t.mode].icon, 11)}${TMODE_ANY[t.mode].label}</span>` : ''}
          ${t.place ? `<span class="tag t-sky">${ic('mapPin', 11)}${esc(t.place)}</span>` : ''}
          <span class="tag ${t.date ? 't-lilac' : 't-gray'}">${ic('calendar', 11)}${trainingDateLabel(t)}</span>
          ${!finished && t.date ? `<span class="tag t-coral">${ic('clock', 11)}${untilLabel(t.date)}</span>` : ''}
          ${isTempTraining(t) ? `<span class="tag t-peach">${ic('cloudOff', 11)}ממתין לסנכרון</span>` : ''}
        </div>
        ${contact ? `<div class="training-contact">${ic('user', 13)} ${esc(contact)}</div>` : ''}
      </div>
    </div>
    ${course ? `<div class="training-actions course-actions">${courseButtons(course, { date: t.date })}</div>` : ''}
    ${finished ? `
      <div class="training-actions">
        <button class="pill-toggle ${t.pay_received == 1 ? 'on' : ''}" data-pay="${t.id}">
          ${ic(t.pay_received == 1 ? 'check' : 'banknote', 14)}
          ${t.pay_received == 1 ? 'התשלום התקבל' : 'ממתין לתשלום'}${t.pay_amount ? ` · ${esc(t.pay_amount)}` : ''}
        </button>
        ${fuList(t).map((f, i) => `
          <button class="pill-toggle small ${f.done == 1 ? 'on' : ''}" data-fu="${i}" data-tid="${t.id}" title="${esc(f.label)}">
            ${ic(fuIcon(f.label), 13)}<span class="fu-label">${esc(f.label)}</span>
          </button>`).join('')}
      </div>` : ''}
  </div>`;
}

/* השתלמויות ברשימת ההדרכות: כל השתלמות מופיעה לפי המפגש הבא *שבאחריותי* (לא לפי ההדרכה היחידה שקושרה אליה,
   שאחרי המפגש הראשון נכנסת ל"הסתיימו"). הפריט וירטואלי — לא נשמר, ונפתח כחלון ההשתלמות. */
function courseNextMine(c) {
  const today = todayStr();
  return courseSessions(c).filter(s => sessionIsMine(s) && s.date && s.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date) || (a.from || '').localeCompare(b.from || ''))[0] || null;
}
function courseTrainingItems(all) {
  const out = [];
  coursesList().forEach(c => {
    const s = courseNextMine(c);
    if (!s) return;
    // הדרכה אמיתית *לא משויכת* באותו יום ובאותה שעת התחלה — כנראה אותו מפגש, לא מציגים פעמיים
    if (all.some(t => !t.course_id && t.date === s.date && s.from && t.time_from === s.from)) return;
    const topic = String(s.topic || '').split(' • ')[0].split(/\.\s/)[0].replace(/\.$/, '');
    out.push({
      id: 'course-' + c.id, _course: true, course_id: c.id, date: s.date,
      time_from: s.from || '', time_to: s.to || '',
      mode: TMODE_ANY[s.mode] ? s.mode : '',
      topic: `מפגש ${s.n}${topic ? ': ' + topic : ''}`,
    });
  });
  return out;
}
/* ---- גיליון מפגש של השתלמות: מידע כללי על ההשתלמות (פעם אחת) + מה שמשתנה בכל מפגש ----
   נשמר בהשתלמות עצמה: שדות כלליים בעמודות שלה, ושדות המפגש בתוך sessions[]. */
const SSTATUS = { '': { label: 'עוד לא התחלתי', color: 'gray' }, working: { label: 'בהכנה', color: 'peach' }, ready: { label: 'מוכן', color: 'teal' } };
const GENERAL_FIELDS = [
  ['audience', 'מאפייני הקהל וידע קודם', 'smile', 'area'], ['equipment', 'ציוד נדרש למשתלמים', 'laptop', 'area'],
  ['people_count', 'כמה משתתפים', 'user'], ['place', 'מקום / פלטפורמה', 'mapPin'],
  ['contact_name', 'איש קשר', 'user'], ['contact_role', 'תפקיד', 'star'],
  ['contact_phone', 'טלפון', 'phone'], ['contact_email', 'מייל', 'mail'],
];
let SESSION_EDIT = null;
function openSessionSheet(cid, n) {
  const c = courseById(cid);
  if (!c) return;
  const all = courseSessions(c).slice().sort((a, b) => (+a.n || 0) - (+b.n || 0));
  const s = all.find(x => x.n == n);
  if (!s) { openCourse(cid); return; }
  const idx = all.indexOf(s), prev = all[idx - 1], next = all[idx + 1];
  const md = SMODE[s.mode];
  const legacy = legacyTrainingFor(c, s.date);
  const v = o => esc(o || '');
  const input = (id, label, icon, val, extra = '') => `<label class="cell"><span class="cell-label">${ic(icon, 12)} ${label}</span><input type="text" id="${id}" value="${v(val)}" ${extra}></label>`;
  const area = (id, label, icon, val, rows = 2, ph = '') => `<label class="cell full"><span class="cell-label">${ic(icon, 12)} ${label}</span><textarea id="${id}" rows="${rows}" placeholder="${esc(ph)}">${v(val)}</textarea></label>`;
  const divider = (icon, label) => `<div class="sheet-divider"><span>${ic(icon, 14)} ${label}</span></div>`;
  const link = (u, icon, label, copy) => u ? (copy
    ? `<button type="button" class="pill-toggle small" data-sslink="${esc(u)}" title="העתקת הקישור">${ic(icon, 13)} ${label}</button>`
    : `<a class="pill-toggle small" href="${esc(u)}" target="_blank" rel="noopener">${ic(icon, 13)} ${label}</a>`) : '';
  let status = s.status || '';

  openModal(`
    <div class="course-head">
      <div class="course-head-main">
        <button type="button" class="course-title course-title-link" id="ss-title" title="לעמוד ההשתלמות">${esc(c.name)}</button>
        ${c.number ? `<span class="tag t-gray">מס׳ השתלמות ${esc(c.number)}</span>` : ''}
      </div>
      <button class="corner-btn" id="ss-course" title="עמוד ההשתלמות (מידע כללי, כל המפגשים, סילבוס, מטלה)">${ic('graduationCap', 16)}</button>
      <button class="corner-btn" id="ss-close" title="סגירה">${ic('x', 18)}</button>
    </div>
    <div class="ss-nav">
      <button type="button" class="pill-toggle small" id="ss-prev" ${prev ? '' : 'disabled'} title="המפגש הקודם">${ic('chevronRight', 13)} ${prev ? 'מפגש ' + prev.n : ''}</button>
      <div class="ss-when"><b>מפגש ${esc(s.n)}</b> · ${esc(sessionWhen(s))}
        ${md ? `<span class="tag t-${md.color}">${ic(md.icon, 11)}${md.label}</span>` : ''}${s.hours ? `<span class="tag t-gray">${esc(s.hours)} שע׳ אק׳</span>` : ''}
        ${sessionIsMine(s) ? '' : `<span class="tag t-rose">לא באחריותי${s.facilitator ? ' · ' + esc(s.facilitator) : ''}</span>`}</div>
      <button type="button" class="pill-toggle small" id="ss-next" ${next ? '' : 'disabled'} title="המפגש הבא">${next ? 'מפגש ' + next.n : ''} ${ic('chevronLeft', 13)}</button>
    </div>
    <div class="ss-links">
      ${link(c.classroom_url, 'graduationCap', 'קלאסרום')}${link(c.meet_url, 'monitor', 'קישור למפגש')}
      ${link(c.syllabus_url, 'fileText', 'סילבוס')}${link(c.assignment_url, 'listTodo', 'מטלת סיכום')}
      ${link(c.group_url, 'users', 'חומר פתוח', true)}${link(c.whatsapp_url, 'messageCircle', 'וואטסאפ', true)}
      ${legacy ? `<button type="button" class="pill-toggle small" id="ss-legacy" title="ההדרכה הישנה שנוצרה למפגש הזה">${ic('presentation', 13)} טופס הדרכה מלא</button>` : ''}
    </div>
    <div class="ss-cols">
      <div class="ss-col">
        ${divider('calendar', 'המפגש הזה')}
        ${input('ss-topic', 'נושא', 'sparkles', s.topic)}
        ${area('ss-content', 'תוכן המפגש (מהסילבוס)', 'listTodo', s.content, 2)}
        ${area('ss-product', 'תוצר להגשה', 'check', s.product, 2)}
        ${area('ss-prep', 'הערות הכנה', 'pencil', s.prep, 5, 'רעיונות, פעילויות, מה לזכור להביא או לבדוק…')}
        <label class="cell full"><span class="cell-label">${ic('monitor', 12)} מצגת המפגש</span>
          <div class="url-row"><input type="url" id="ss-slides_url" value="${v(s.slides_url)}" placeholder="https://..." dir="ltr">
            <button type="button" class="icon-btn" data-copyfield="ss-slides_url" title="העתקה">${ic('copy', 15)}</button></div></label>
        <div class="cell full"><span class="cell-label">${ic('check', 12)} מצב ההכנה</span>
          <div class="seg" id="ss-status">${Object.entries(SSTATUS).map(([k, x]) => `<button type="button" class="seg-btn c-${x.color} ${status === k ? 'on' : ''}" data-sstatus="${k}">${x.label}</button>`).join('')}</div></div>
      </div>
      <div class="ss-col">
        ${divider('graduationCap', 'על ההשתלמות כולה')}
        ${(() => {
          const filled = GENERAL_FIELDS.filter(([f]) => c[f]);
          return (filled.length ? filled.map(([f, label, icon]) => `<div class="cell full ss-info"><span class="cell-label">${ic(icon, 12)} ${label}</span><div class="ss-info-val">${esc(c[f])}</div></div>`).join('')
            : '<p class="ss-hint">עוד לא הוזן מידע כללי על ההשתלמות.</p>')
            + `<button type="button" class="pill-toggle small" id="ss-course2">${ic('pencil', 13)} ${filled.length ? 'עריכה' : 'השלמה'} בעמוד ההשתלמות</button>`;
        })()}
      </div>
    </div>
    <div class="sheet-actions">
      <button class="btn btn-ghost" id="ss-cancel">סגירה</button>
      <button class="btn btn-primary" id="ss-save">שמירה</button>
    </div>`);
  $('#modal').classList.add('modal-wide');

  const collect = () => {
    return { sess: { topic: $('#ss-topic').value.trim(), content: $('#ss-content').value.trim(), product: $('#ss-product').value.trim(),
      prep: $('#ss-prep').value.trim(), slides_url: $('#ss-slides_url').value.trim(), status }, gen: {} };
  };
  SESSION_EDIT = { base: JSON.stringify(collect()), armed: false };
  const dirty = () => !!SESSION_EDIT && JSON.stringify(collect()) !== SESSION_EDIT.base;
  // יציאה עם שינויים שלא נשמרו דורשת לחיצה שנייה (תוך 4 שניות) — כדי שלא יאבד תוכן בטעות
  const guard = fn => () => {
    if (!dirty()) { SESSION_EDIT = null; fn(); return; }
    if (SESSION_EDIT.armed) { SESSION_EDIT = null; fn(); return; }
    SESSION_EDIT.armed = true;
    toast('יש שינויים שלא נשמרו — שמירה, או לחצי שוב כדי לצאת בלי לשמור');
    setTimeout(() => { if (SESSION_EDIT) SESSION_EDIT.armed = false; }, 4000);
  };
  $('#ss-close').onclick = guard(closeModal);
  $('#ss-cancel').onclick = guard(closeModal);
  $('#ss-course').onclick = guard(() => openCourse(cid, 'ov'));
  $('#ss-course2').onclick = guard(() => openCourse(cid, 'ov'));
  $('#ss-title').onclick = guard(() => openCourse(cid, 'ov'));
  $('#modal-backdrop').onclick = e => { if (e.target === $('#modal-backdrop')) guard(closeModal)(); };
  if (prev) $('#ss-prev').onclick = guard(() => openSessionSheet(cid, prev.n));
  if (next) $('#ss-next').onclick = guard(() => openSessionSheet(cid, next.n));
  if (legacy) $('#ss-legacy').onclick = guard(() => { closeModal(); openTrainingSheet(legacy.id); });
  $$('#modal [data-sslink]').forEach(b => b.onclick = () => copyText(b.dataset.sslink, 'הקישור הועתק'));
  $$('#modal [data-copyfield]').forEach(b => b.onclick = () => { const el = $('#' + b.dataset.copyfield); if (el && el.value) copyText(el.value, 'הועתק'); });
  $$('#ss-status [data-sstatus]').forEach(b => b.onclick = () => {
    status = b.dataset.sstatus;
    $$('#ss-status [data-sstatus]').forEach(x => x.classList.toggle('on', x === b));
  });
  $('#ss-save').onclick = async () => {
    const d = collect(), fresh = courseById(cid) || c;
    const sessions = courseSessions(fresh).map(x => x.n == n ? { ...x, ...d.sess } : x);
    const saved = await saveCourse({ id: cid, sessions });
    if (!saved) return;
    SESSION_EDIT = null; render(); toast('נשמר');
    openSessionSheet(cid, n);
  };
}

/* לחיצה על השתלמות / מפגש שלה ← גיליון המפגש: מידע כללי על ההשתלמות (נשמר פעם אחת) + מה שמשתנה במפגש
   (נושא, תוכן, תוצר, הערות הכנה, מצגת, מצב הכנה). */
function openCourseSession(cid) {
  const c = courseById(cid);
  if (!c) return;
  const s = courseNextMine(c);
  if (s) { openSessionSheet(cid, s.n); return; }
  // אין מפגש קרוב שלי: המפגש האחרון שלי (לעיון), ואם אין — חלון ההשתלמות
  const mine = courseSessions(c).filter(sessionIsMine).sort((a, b) => (+b.n || 0) - (+a.n || 0))[0];
  if (mine) openSessionSheet(cid, mine.n); else openCourse(cid);
}

function coursesSectionHtml() {
  const list = coursesList().slice().sort((a, b) => {
    const na = courseNextMine(a), nb = courseNextMine(b);
    return (na ? na.date : '9999').localeCompare(nb ? nb.date : '9999') || (courseFirstDate(a) || '').localeCompare(courseFirstDate(b) || '');
  });
  if (!list.length) return '';
  return `
  <div class="section-title">${ic('graduationCap', 18)} השתלמויות <span class="count">${list.length}</span></div>
  <div class="course-list">
    ${list.map(c => {
      const st = courseStats(c), nx = courseNextMine(c);
      return `
      <button type="button" class="course-row" data-open-course="${c.id}">
        <span class="course-row-title">${esc(c.name)}</span>
        <span class="course-row-meta">
          ${c.number ? `<span class="tag t-gray">מס' ${esc(c.number)}</span>` : ''}
          <span class="tag ${nx ? 't-coral' : 't-gray'}">${ic('calendar', 11)}${nx ? `מפגש ${nx.n} · ${shortDate(nx.date)} · ${untilLabel(nx.date)}` : 'אין מפגשים באחריותי בהמשך'}</span>
          <span class="tag ${st.mine === st.total ? 't-teal' : 't-rose'}">${ic('users', 11)}${st.mine === st.total ? `${st.total} מפגשים` : `שלי ${st.mine} מתוך ${st.total}`}</span>
        </span>
      </button>`;
    }).join('')}
  </div>`;
}

function renderTrainings() {
  const today = todayStr();
  const all = trainingsList();
  const coversSession = t => { const c = t.course_id ? courseById(t.course_id) : null; return !!(c && t.date && courseSessions(c).some(x => x.date === t.date)); };
  const upcoming = [...all.filter(t => (!t.date || t.date >= today) && !coversSession(t)), ...courseTrainingItems(all)]
    .sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999'));
  const finished = all.filter(t => t.date && t.date < today)
    .sort((a, b) => b.date.localeCompare(a.date));
  const next = upcoming.length && upcoming[0].date ? upcoming[0] : null;
  const rest = next ? upcoming.slice(1) : upcoming;

  const heroHtml = next ? `
  <div class="training-hero ${next.mode === 'async' ? 'is-async' : ''}" data-tedit="${next.id}">
    <div class="training-hero-top">
      <span class="tag t-coral" style="font-size:.8rem">${ic('clock', 12)}${untilLabel(next.date)}</span>
      ${isTempTraining(next) ? `<span class="tag t-peach">${ic('cloudOff', 11)}ממתין לסנכרון</span>` : ''}
    </div>
    <h2>${esc(next.topic || 'הדרכה')}</h2>
    <div class="training-hero-meta">
      ${next.mode && TMODE_ANY[next.mode] ? `<span>${ic(TMODE_ANY[next.mode].icon, 15)} ${TMODE_ANY[next.mode].label}</span>` : ''}
      ${next.place ? `<span>${ic('mapPin', 15)} ${esc(next.place)}</span>` : ''}
      <span>${ic('calendar', 15)} ${trainingDateLabel(next)}</span>
      ${next.people_count ? `<span>${ic('user', 15)} ${esc(next.people_count)} משתתפים</span>` : ''}
    </div>
    ${next.message ? `<div class="training-hero-msg">${ic('sparkles', 14)} ${esc(next.message)}</div>` : ''}
    <div class="training-hero-actions">
      ${next.contact_phone ? `<a class="btn btn-ghost hero-btn" href="tel:${esc(next.contact_phone)}" onclick="event.stopPropagation()">${ic('phone', 15)} ${esc(next.contact_name || 'להתקשר')}</a>` : ''}
      ${next.contact_email ? `<a class="btn btn-ghost hero-btn" href="mailto:${esc(next.contact_email)}" onclick="event.stopPropagation()">${ic('mail', 15)} מייל</a>` : ''}
      ${next.slides_url ? `<button class="btn btn-ghost hero-btn" data-copy="${esc(next.slides_url)}">${ic('monitor', 15)} העתקת מצגת</button>` : ''}
      ${next.recording_url ? `<button class="btn btn-ghost hero-btn" data-copy="${esc(next.recording_url)}">${ic('mic', 15)} העתקת הקלטה</button>` : ''}
      ${gcalUrl(next) ? `<a class="btn btn-ghost hero-btn" href="${gcalUrl(next)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${ic('calendar', 15)} הוספה ליומן גוגל</a>` : ''}
      ${next._course ? '' : `<button class="btn btn-ghost hero-btn" data-copytraining="${next.id}" title="כל הפרטים כטקסט מסודר">${ic('copy', 15)} העתקת הכל</button>`}
    </div>
    ${courseOf(next) ? `
    <div class="training-hero-actions hero-course">
      <button type="button" class="hero-course-name tag-btn" data-course-open="ov" data-course="${courseOf(next).id}" title="לעמוד ההשתלמות">${ic('graduationCap', 14)} ${esc(courseOf(next).name)}</button>
      ${courseButtons(courseOf(next), { cls: 'btn btn-ghost hero-btn', date: next.date })}
    </div>` : ''}
  </div>` : '';

  return `
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
    <div class="section-title" style="margin:0">${ic('presentation', 20)} הדרכות <span class="count">${upcoming.length}</span></div>
    <div style="display:flex;gap:8px">
      <button class="btn btn-ghost" id="btn-courses" title="סילבוסים, מטלות ומחוונים">${ic('graduationCap', 16)} השתלמויות${coursesList().length ? ` <span class="count">${coursesList().length}</span>` : ''}</button>
      <button class="btn btn-ghost" id="btn-new-training">${ic('plus', 16)} הדרכה</button>
    </div>
  </div>
  ${heroHtml}
  ${rest.length ? `
    <div class="section-title">בהמשך <span class="count">${rest.length}</span></div>
    <div class="task-list">${rest.map(t => trainingCard(t)).join('')}</div>` : ''}
  ${!all.length ? `
    <div class="empty-state">${ic('presentation', 44)}<p>עוד אין הדרכות</p><p class="sub">כל מה שתקלידי נשמר גם בלי רשת</p></div>` : ''}
  ${finished.length ? `
    <button class="section-title finished-toggle" id="toggle-finished" style="background:none;border:none;cursor:pointer">
      ${ic('chevronDown', 16)} הסתיימו <span class="count">${finished.length}</span>
      ${finished.some(t => t.pay_received != 1 && t.pay_amount) ? `<span class="tag t-peach">${ic('banknote', 11)}יש תשלומים פתוחים</span>` : ''}
    </button>
    ${SHOW_FINISHED_TRAININGS ? `<div class="task-list">${finished.map(t => trainingCard(t, { finished: true })).join('')}</div>` : ''}
  ` : ''}
  ${coursesSectionHtml()}`;
}

async function saveTraining(payload, { quiet = false } = {}) {
  const findLocal = () => DATA.trainings.findIndex(x =>
    (payload.id && x.id == payload.id) ||
    (payload.client_id && x.client_id === payload.client_id));
  try {
    const { training } = await api('training_upsert', payload);
    const i = findLocal();
    if (i >= 0) DATA.trainings[i] = training; else DATA.trainings.push(training);
    if (!quiet) toast('נשמר!');
  } catch (e) {
    if (e.isNetwork) {
      OFFLINE = true;
      queuePush('training_upsert', payload);
      const i = findLocal();
      if (i >= 0) Object.assign(DATA.trainings[i], payload);
      else DATA.trainings.push({ pay_received: 0, fu_recording: 0, fu_whatsapp: 0, fu_takeaways: 0, ...payload, id: 'tmp-' + payload.client_id });
      toast('נשמר במכשיר — יסונכרן כשתחזור הרשת');
    } else {
      toast('אופס — ' + e.message);
      return;
    }
  }
  saveCache();
  render();
}

function copyText(text, msg) {
  const done = () => toast(msg || 'הועתק!');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else fallbackCopy(text, done);
}
/* מחיקה בשתי לחיצות: הראשונה "מחממת" את הכפתור ל-3.5 שניות והשנייה מבצעת,
   כדי שלחיצה שגויה (בעיקר בפינה שליד כפתור הסגירה) לא תמחק כלום. */
function armDelete(btn, run) {
  const idle = btn.innerHTML;
  let timer = null;
  btn.onclick = () => {
    if (!timer) {
      btn.classList.add('armed');
      btn.innerHTML = `${ic('trash', 14)} בטוחה? לחצי שוב למחיקה`;
      timer = setTimeout(() => { timer = null; btn.classList.remove('armed'); btn.innerHTML = idle; }, 3500);
      return;
    }
    clearTimeout(timer); timer = null;
    run();
  };
}
function fallbackCopy(text, done) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); done(); } catch (e) {}
  ta.remove();
}

/* ============ העתקה חכמה ============ */
/* טקסט מתויג ודחוס להדבקה בשיחה עם בינה: שדות קרובים מתאחדים לשורה אחת עם
   פסיקים, וקבוצות נפרדות מופרדות בנקודה-פסיק. שדות ריקים פשוט לא מופיעים. */

function fmtTrainingDate(t) {
  if (!t.date) return '';
  const d = new Date(t.date + 'T12:00:00');
  const day = 'יום ' + DAY_NAMES[d.getDay()];
  const date = `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`;
  const hours = t.time_from ? `${t.time_from}${t.time_to ? '–' + t.time_to : ''}` : '';
  return [day, date, hours].filter(Boolean).join(', ');
}

function trainingToText(t, fu) {
  const L = [];
  const add = (label, val) => { if (val) L.push(`${label}: ${val}`); };
  const join = (arr, sep = ', ') => arr.filter(x => x && String(x).trim()).join(sep);

  add('הדרכה', t.topic);
  const course = courseOf(t);
  add('חלק מהשתלמות', course && course.name);
  add('מתי', fmtTrainingDate(t));
  add('איפה', join([t.place, TMODE[t.mode]?.label], ' — '));
  add('איש קשר', join([t.contact_name, t.contact_role, t.contact_phone, t.contact_email]));
  add('תשלום', join([
    t.pay_amount, t.pay_process,
    t.pay_amount || t.pay_process ? (t.pay_received == 1 ? 'התקבל' : 'טרם התקבל') : '',
  ], '; '));
  add('קהל', join([t.people_count ? t.people_count + ' משתתפים' : '', t.audience], '; '));
  add('סגנון', t.style);
  add('רעיונות', t.ideas);
  add('כלים', t.tools);
  add('מסר מרכזי', t.message);
  add('מבנה', t.structure);
  add('ציוד למורים', t.equipment);
  add('קישורים', join([
    t.slides_url ? 'מצגת ' + t.slides_url : '',
    t.recording_url ? 'הקלטה ' + t.recording_url : '',
  ], '; '));

  const list = fu || fuList(t);
  const didDone = list.filter(f => f.done == 1).map(f => f.label);
  const todo = list.filter(f => f.done != 1).map(f => f.label);
  add('פעולות משלימות', join([
    didDone.length ? 'בוצע — ' + didDone.join(', ') : '',
    todo.length ? 'ממתין — ' + todo.join(', ') : '',
  ], '; '));
  add('הערות', t.notes);

  return L.join('\n');
}

function taskToText(t) {
  const p = projectOf(t);
  const L = [];
  const add = (label, val) => { if (val) L.push(`${label}: ${val}`); };
  add('משימה', t.title);
  add('פרויקט', p ? p.name : '');
  add('סטטוס', join_([STATUS[t.status]?.label, t.is_next == 1 ? 'מסומנת לעכשיו' : '']));
  add('תיוג', join_([CONTEXTS[t.context]?.label, ENERGY[t.energy]?.label, SIZE[t.size] ? 'גודל ' + SIZE[t.size].label : '']));
  add('תאריך יעד', t.due_date ? fmtTrainingDate({ date: t.due_date }) : '');
  add('הערות', t.notes);
  return L.join('\n');
  function join_(a) { return a.filter(x => x && String(x).trim()).join(', '); }
}

/** מעתיק ומדווח כמה שדות נכנסו, כדי שיהיה ברור שזה תפס. */
function copySmart(text, what) {
  if (!text || !text.trim()) { toast('אין מה להעתיק עדיין'); return; }
  const n = text.split('\n').length;
  copyText(text, `${what} — ${n} שדות הועתקו`);
}

/* ============ השתלמויות ============ */
/* השתלמות היא ישות משותפת: סילבוס, מטלה, מחוון ונוסח "ברוכים הבאים". הדרכות מצביעות
   עליה (course_id), כך שאותה השתלמות משרתת כמה הדרכות. מפגש שאינו באחריותי (מנחה אחר)
   נשמר עם mine:false ומוצג מעומעם — כדי שיהיה ברור במבט מה שלי ומה לא. */

const SMODE = {
  online:   { label: 'מקוון',        icon: 'monitor', color: 'lilac' },
  async:    { label: 'א-סינכרוני',   icon: 'clock',   color: 'peach' },
  physical: { label: 'פנים אל פנים', icon: 'mapPin',  color: 'sky' },
  hybrid:   { label: 'היברידי',      icon: 'refresh', color: 'teal' },
};
const DEFAULT_SIGNATURE = 'בהצלחה רבה!\nחפציה בן ארצי,\nמנחת ההשתלמות';
// טקסט שהוקלד בלשונית "ברוכים הבאים" ועוד לא נשמר — שורד מעבר בין לשוניות
const COURSE_UI = { welcome: {} };

function coursesList() { return DATA.courses || []; }
function courseById(id) { return coursesList().find(c => c.id == id) || null; }
function courseOf(t) { return t && t.course_id ? courseById(t.course_id) : null; }
function courseSessions(c) {
  try { const l = JSON.parse(c.sessions || '[]'); return Array.isArray(l) ? l : []; } catch (e) { return []; }
}
const sessionIsMine = s => s.mine !== false;
function courseStats(c) {
  const all = courseSessions(c), mine = all.filter(sessionIsMine);
  return { total: all.length, mine: mine.length, hours: mine.reduce((a, s) => a + (+s.hours || 0), 0) };
}
function courseFirstDate(c) {
  return courseSessions(c).map(s => s.date).filter(Boolean).sort()[0] || '';
}
function shortDate(iso) {
  const d = new Date(iso + 'T12:00:00');
  return `${d.getDate()}.${d.getMonth() + 1}.${String(d.getFullYear()).slice(2)}`;
}
function sessionWhen(s) {
  if (!s.date) return s.date_text || 'מועד לא נקבע';
  const d = new Date(s.date + 'T12:00:00');
  let x = `יום ${DAY_NAMES[d.getDay()]} · ${shortDate(s.date)}`;
  if (s.from) x += ` · ${s.from}${s.to ? '–' + s.to : ''}`;
  return x;
}

/* מחוון: JSON {headers, rows} כשיש טבלה, אחרת טקסט חופשי */
function courseRubric(c) {
  if (!c.rubric) return null;
  try { const r = JSON.parse(c.rubric); if (r && Array.isArray(r.rows)) return r; } catch (e) {}
  return { text: c.rubric };
}
function rubricToText(r) {
  if (!r) return '';
  if (r.text) return r.text;
  return [r.headers, ...r.rows].map(row => row.join(' | ')).join('\n');
}
function rubricFromText(txt) {
  const lines = String(txt || '').split('\n').map(s => s.trim()).filter(Boolean);
  if (lines.length >= 2 && lines.every(l => l.includes(' | '))) {
    const rows = lines.map(l => l.split(' | ').map(s => s.trim()));
    return JSON.stringify({ headers: rows[0], rows: rows.slice(1) });
  }
  return String(txt || '').trim();
}

/* טקסט מסודר של הסילבוס — להדבקה בשיחה עם הבינה */
function courseToText(c) {
  const L = [`השתלמות: ${c.name}${c.number ? ` (מס' ${c.number})` : ''}`];
  if (c.summary) L.push(c.summary);
  const st = courseStats(c);
  if (st.mine !== st.total) L.push(`באחריותי ${st.mine} מתוך ${st.total} מפגשים`);
  courseSessions(c).forEach(s => {
    const md = SMODE[s.mode];
    const head = [sessionWhen(s), md && md.label, s.hours ? s.hours + " שעות אק'" : ''].filter(Boolean).join(', ');
    L.push('', `${s.n}. ${head} — ${s.topic}${sessionIsMine(s) ? '' : ` [לא באחריותי${s.facilitator ? ': ' + s.facilitator : ''}]`}`);
    if (s.content) L.push(`   תוכן: ${s.content}`);
    if (s.product) L.push(`   תוצר: ${s.product}`);
  });
  if (c.assignment) L.push('', 'מטלת הסיכום:', c.assignment);
  const rt = rubricToText(courseRubric(c));
  if (rt) L.push('', 'מחוון:', rt);
  if (c.notes) L.push('', `הערה: ${c.notes}`);
  return L.join('\n');
}

async function saveCourse(payload) {
  try {
    const { course } = await api('course_upsert', payload);
    const i = DATA.courses.findIndex(x => x.id == course.id);
    if (i >= 0) DATA.courses[i] = course; else DATA.courses.push(course);
    saveCache();
    return course;
  } catch (e) {
    toast(e.isNetwork ? 'אין רשת כרגע — עריכת השתלמויות נשמרת רק כשמחוברים' : 'אופס — ' + e.message);
    return null;
  }
}

/* ---- מייל ברוכים הבאים: נבנה מהשדות, וניתן לעריכה חופשית ---- */
function welcomeSignature() { return (DATA.settings && DATA.settings.welcome_signature) || DEFAULT_SIGNATURE; }

function welcomeMissing(c) {
  const m = [];
  if (!c.number) m.push("מס' השתלמות");
  if (!courseFirstDate(c)) m.push('תאריך מפגש ראשון');
  if (!c.meet_url) m.push('קישור למפגשים');
  if (!c.classroom_url) m.push('קלאסרום');
  if (!c.group_url) m.push('קבוצה בחומר פתוח');
  if (!c.whatsapp_url) m.push('קבוצת וואטסאפ');
  if (!c.status_url) m.push('קישור לסטטוס');
  if (!c.syllabus_url) m.push('קישור לסילבוס');
  if (!c.assignment_url) m.push('קישור למטלת סיכום');
  return m;
}

const COURSE_SITE = 'https://tikshuv.chepti.com/aia';
function buildWelcome(c) {
  const first = courseSessions(c).filter(s => s.date).sort((a, b) => a.date.localeCompare(b.date))[0];
  const when = first
    ? `${shortDate(first.date)} יום ${DAY_NAMES[new Date(first.date + 'T12:00:00').getDay()]}${first.from ? ' בשעה ' + first.from : ''}`
    : '';
  const items = [];
  if (c.meet_url) items.push(`קישור למפגשים: ${c.meet_url}`);
  // ניסוח לכל הנמענים (לא רק נשים): בלי "אתן", "עמיתות", "אחת לשניה"
  if (c.classroom_url) items.push(`מרחב מלווה למידה – קלאסרום – בו יהיו ההקלטות, ההודעות והמצגות. לחצו כדי להצטרף, ושימו לב להתחבר עם המייל האישי שלכם ולא עם חשבון של מישהו אחר: ${c.classroom_url}`);
  items.push(`אתר הקורס, עם כל היחידות והחומרים ללמידה: ${COURSE_SITE}`);
  items.push('התחברו לאתר השיתוף "חומר פתוח" https://openstuff.co.il/ בעזרת חשבון הגוגל שלכם. כאן תגישו את התוצרים ותגיבו לתוצרים של המשתתפים האחרים.'
    + (c.group_url ? ` הצטרפו לקבוצה שלנו בפנים, כדי לראות את התוצרים של כולם ולהגיב להם: ${c.group_url}` : ''));
  if (c.status_url) items.push(`סטטוס אישי: לבדוק בכל רגע נוכחות במפגשים, מטלות שהוגשו, התקדמות בלמידה באתר, סילבוס ודרישות. בוחרים את השם ושני אימוג׳ים (כמו קוד אישי קטן): ${c.status_url}`);
  if (c.whatsapp_url) items.push(`קבוצת הוואטסאפ של ההשתלמות, לעדכונים ושאלות: ${c.whatsapp_url}`);
  if (c.syllabus_url) items.push(`הסילבוס של ההשתלמות, עם לוח המפגשים: ${c.syllabus_url}`);
  if (c.assignment_url) items.push(`מטלת הסיכום והמחוון של ההשתלמות (כדאי להכיר אותם כבר מההתחלה): ${c.assignment_url}`);
  const L = [];
  if (c.number) L.push(`(מס' השתלמות ${c.number})`, '');
  L.push(`כמה דברים חשובים לקראת תחילת ההשתלמות${when ? ' בתאריך: ' + when : ''}`, '');
  items.forEach((x, i) => L.push(`${i + 1}. ${x}`));
  L.push('', welcomeSignature());
  return L.join('\n');
}

/* העתקה עשירה: ב-Gmail הקישורים נשארים לחיצים. נופל לטקסט פשוט אם הדפדפן לא תומך. */
function copyRich(text, msg) {
  const html = '<div dir="rtl">' + esc(text).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1">$1</a>').replace(/\n/g, '<br>') + '</div>';
  if (navigator.clipboard && window.ClipboardItem) {
    navigator.clipboard.write([new ClipboardItem({
      'text/plain': new Blob([text], { type: 'text/plain' }),
      'text/html': new Blob([html], { type: 'text/html' }),
    })]).then(() => toast(msg)).catch(() => copyText(text, msg));
  } else copyText(text, msg);
}

/* ---- חלון ההשתלמות: שלוש לשוניות (סילבוס / מטלה ומחוון / ברוכים הבאים) ---- */
let lastCourseOpts = {};
/* ההדרכה המקורית (טופס ההדרכה) שהפכה להשתלמות: משויכת במפורש, או באותו תאריך ושעה של מפגש */
function legacyTrainingFor(c, date) {
  const ss = courseSessions(c).filter(x => x.date && (!date || x.date === date));
  return trainingsList().find(t => t.date && (t.course_id == c.id
    ? (!date || t.date === date)
    : !t.course_id && ss.some(x => x.date === t.date && (!x.from || !t.time_from || x.from === t.time_from)))) || null;
}
const LEGACY_FIELDS = [['audience', 'מאפייני הקהל וידע קודם'], ['ideas', 'רעיונות למפגש'], ['tools', 'כלים שיילמדו'], ['message', 'מסר מרכזי מבוקש'],
  ['structure', 'מבנה מבוקש'], ['equipment', 'ציוד נדרש'], ['notes', 'הערות'], ['pay_amount', 'תשלום'], ['contact_name', 'איש קשר'], ['contact_role', 'תפקיד'], ['place', 'מקום']];
function legacyBlockHtml(c) {
  const t = legacyTrainingFor(c);
  if (!t) return '';
  const rows = LEGACY_FIELDS.filter(([f]) => t[f]).map(([f, l]) => `<div class="cell full ss-info"><span class="cell-label">${l}</span><div class="ss-info-val">${esc(t[f])}</div></div>`).join('');
  if (!rows) return '';
  return `<details class="ov-legacy"><summary>${ic('presentation', 14)} מידע מטופס ההדרכה המקורית (${esc(t.topic || '')})</summary>
    ${rows}<button type="button" class="pill-toggle small" id="ov-legacy-open">${ic('pencil', 13)} פתיחת טופס ההדרכה המלא</button></details>`;
}

/* עמוד ההשתלמות (מרכז): קישורים, מידע כללי לעריכה, וכרטיס לכל מפגש. גיליון המפגש שואב ממנו. */
function courseOverviewHtml(c) {
  const v = o => esc(o || '');
  const list = courseSessions(c).slice().sort((a, b) => (+a.n || 0) - (+b.n || 0));
  const next = courseNextMine(c);
  const link = (u, icon, label) => u ? `<a class="pill-toggle small" href="${esc(u)}" target="_blank" rel="noopener">${ic(icon, 13)} ${label}</a>` : '';
  const input = (f, label, icon, val, extra = '') => `<label class="cell"><span class="cell-label">${ic(icon, 12)} ${label}</span><input type="text" id="ov-g-${f}" value="${v(val)}" ${extra}></label>`;
  const area = (f, label, icon, val) => `<label class="cell full"><span class="cell-label">${ic(icon, 12)} ${label}</span><textarea id="ov-g-${f}" rows="3">${v(val)}</textarea></label>`;
  const cards = list.map(s => {
    const md = SMODE[s.mode], stt = SSTATUS[s.status || ''] || SSTATUS[''];
    const past = s.date && s.date < todayStr();
    return `<button type="button" class="ov-sess ${past ? 'past' : ''} ${next && next.n == s.n ? 'is-next' : ''} ${sessionIsMine(s) ? '' : 'not-mine'}" data-ov-sess="${esc(s.n)}">
      <span class="ov-sess-n">${esc(s.n)}</span>
      <span class="ov-sess-main">
        <span class="ov-sess-topic">${esc(String(s.topic || 'מפגש ' + s.n).split(' • ')[0])}</span>
        <span class="ov-sess-meta">${esc(sessionWhen(s))}${md ? ` · ${esc(md.label)}` : ''}</span>
      </span>
      ${sessionIsMine(s) ? `<span class="tag t-${stt.color}">${stt.label}</span>` : `<span class="tag t-rose">${esc(s.facilitator || 'לא שלי')}</span>`}
    </button>`;
  }).join('');
  return `
    <div class="ss-links">
      ${link(c.classroom_url, 'graduationCap', 'קלאסרום')}${link(c.meet_url, 'monitor', 'קישור למפגש')}
      ${link(c.syllabus_url, 'fileText', 'סילבוס')}${link(c.assignment_url, 'listTodo', 'מטלת סיכום')}
      ${link(c.group_url, 'users', 'חומר פתוח')}${link(c.whatsapp_url, 'messageCircle', 'וואטסאפ')}
    </div>
    <div class="sheet-divider"><span>${ic('calendar', 14)} המפגשים (${list.length}) · לחיצה פותחת את כרטיס המפגש</span></div>
    <div class="ov-sessions">${cards || '<div class="fu-empty">אין מפגשים — אפשר להוסיף בעריכה</div>'}</div>
    ${legacyBlockHtml(c)}
    <div class="sheet-divider"><span>${ic('graduationCap', 14)} מידע כללי על ההשתלמות</span></div>
    <p class="ss-hint">נשמר פעם אחת כאן, ומופיע אוטומטית בכרטיס של כל מפגש.</p>
    <div class="ov-fields">
      ${GENERAL_FIELDS.map(([f, label, icon, kind]) => kind === 'area' ? area(f, label, icon, c[f]) : input(f, label, icon, c[f], f === 'contact_phone' ? 'type="tel"' : '')).join('')}
    </div>
    <div class="sheet-actions"><button class="btn btn-primary" id="ov-save">שמירת המידע הכללי</button></div>`;
}
function bindCourseOverview(c) {
  const lo = $('#ov-legacy-open');
  if (lo) lo.onclick = () => { const t = legacyTrainingFor(c); if (t) { closeModal(); openTrainingSheet(t.id); } };
  $$('#modal [data-ov-sess]').forEach(b => b.onclick = () => openSessionSheet(c.id, b.dataset.ovSess));
  $('#ov-save').onclick = async () => {
    const gen = {};
    GENERAL_FIELDS.forEach(([f]) => { gen[f] = $('#ov-g-' + f).value.trim(); });
    if (await saveCourse({ id: c.id, ...gen })) { render(); toast('נשמר'); openCourse(c.id, 'ov'); }
  };
}

function openCourse(id, tab = 'ov', opts = {}) {
  lastCourseOpts = opts;
  const c = courseById(id);
  if (!c) { toast('ההשתלמות לא נמצאה'); return; }
  // "עמוד ההשתלמות" = טופס ההדרכה המלא (אם יש): נפתח ישירות, ומשויך להשתלמות כדי שכל הכפתורים והמפגשים יהיו בו
  if (tab === 'ov') {
    const lt = legacyTrainingFor(c);
    if (lt) {
      closeModal();
      if (!lt.course_id) saveTraining({ ...trainingRef(lt), course_id: c.id }, { quiet: true });
      openTrainingSheet(lt.id);
      return;
    }
  }
  const TABS = [['ov', 'home', 'עמוד ההשתלמות'], ['syl', 'graduationCap', 'סילבוס'], ['asg', 'fileText', 'מטלה ומחוון'], ['wel', 'mail', 'מייל ברוכים הבאים'], ['wa', 'messageCircle', 'תיאור לקבוצת הווצפ']];
  const body = tab === 'ov' ? courseOverviewHtml(c) : tab === 'asg' ? courseAssignmentHtml(c) : tab === 'wel' ? courseWelcomeHtml(c) : tab === 'wa' ? courseWhatsappHtml(c) : courseSyllabusHtml(c, opts);
  openModal(`
    <div class="course-head">
      <div class="course-head-main">
        <div class="course-title">${esc(c.name)}</div>
        ${c.number ? `<span class="tag t-gray">מס׳ השתלמות ${esc(c.number)}</span>` : ''}
      </div>
      <button class="corner-btn" id="cm-edit" title="עריכת ההשתלמות">${ic('pencil', 16)}</button>
      <button class="corner-btn" id="cm-close" title="סגירה">${ic('x', 18)}</button>
    </div>
    <div class="course-tabs">
      ${TABS.map(([k, i, l]) => `<button type="button" class="pill-toggle ${k === tab ? 'on' : ''}" data-cm-tab="${k}">${ic(i, 14)} ${l}</button>`).join('')}
    </div>
    <div class="course-body">${body}</div>`);
  $('#modal').classList.add('modal-wide');
  $('#cm-close').onclick = closeModal;
  $('#cm-edit').onclick = () => openCourseEditor(id);
  $('#modal-backdrop').onclick = e => { if (e.target === $('#modal-backdrop')) closeModal(); };
  $$('#modal [data-cm-tab]').forEach(b => b.onclick = () => openCourse(id, b.dataset.cmTab, opts));
  if (tab === 'ov') bindCourseOverview(c);
  else if (tab === 'asg') bindCourseAssignment(c);
  else if (tab === 'wel') bindCourseWelcome(c);
  else if (tab === 'wa') bindCourseWhatsapp(c);
  else bindCourseSyllabus(c);
}

/* טבלה קומפקטית — נועדה להיכנס למסך אחד ולהצטלם: שורה למפגש, בלי כרטיסים.
   תאריך ושעה בעמודה אחת (שתי שורות קטנות), אופן כתג קצר, נושא, תוצר, ומי אחראי/ת. */
const SMODE_SHORT = { online: 'מקוון', async: 'א-סינכרוני', physical: 'פנים אל פנים', hybrid: 'היברידי' };
function sessionRow(s, focusDate, showContent) {
  const mine = sessionIsMine(s), md = SMODE[s.mode];
  const past = s.date && s.date < todayStr();
  const focus = focusDate && s.date === focusDate;
  let day = '', time = '';
  if (s.date) {
    const d = new Date(s.date + 'T12:00:00');
    day = `<b>${DAY_SHORT[d.getDay()]}׳</b> ${shortDate(s.date)}`;
    time = s.from ? `${s.from}–${s.to || ''}` : '';
  } else day = `<span class="st-free">${esc(s.date_text || 'לא נקבע')}</span>`;
  // מתוך "אופן" חופשי משאירים רק מה שהתג לא אומר כבר (למשל "מחוץ לפסג"ה", חדר, פלטפורמה)
  const MODE_WORDS = /^(סינכרוני|א-?סינכרוני|אסינכרוני|וירטואלי|מקוון|פנים אל פנים|פא"פ|סדנה|זום)$/;
  const place = (s.mode_text || '').split(/\s*[–·]\s*/).map(p => p.trim()).filter(p => p && !MODE_WORDS.test(p)).join(' · ');
  return `
  <tr class="${mine ? '' : 'not-mine'} ${past ? 'past' : ''} ${focus ? 'focus' : ''}" data-sess="${esc(s.n)}" title="פתיחת גיליון המפגש">
    <td class="st-n">${esc(s.n)}</td>
    <td class="st-when">${day}${time ? `<span class="st-time">${esc(time)}</span>` : ''}</td>
    <td class="st-mode">${md ? `<span class="st-mode-tag m-${md.color}">${ic(md.icon, 11)}${SMODE_SHORT[s.mode]}</span>` : ''}${s.hours ? `<span class="st-hours">${esc(s.hours)} שע׳</span>` : ''}</td>
    <td class="st-topic">${focus ? `<span class="tag t-coral st-here">${ic('star', 10)}ההדרכה הזו</span>` : ''}${esc(s.topic)}${place ? `<span class="st-place">${esc(place)}</span>` : ''}${showContent && s.content ? `<span class="st-content">${esc(s.content)}</span>` : ''}</td>
    <td class="st-product">${esc(s.product || '')}</td>
    <td class="st-who">${mine ? `<span class="st-mine">${ic('check', 12)}שלי</span>` : `<span class="st-other">${esc(s.facilitator || 'אחר/ת')}</span>`}</td>
  </tr>`;
}
function sessionTable(list, focusDate, showContent) {
  if (!list.length) return `<div class="fu-empty">אין מפגשים — אפשר להוסיף בעריכה</div>`;
  const hasProduct = list.some(s => s.product);
  return `<div class="sess-table-wrap"><table class="sess-table ${hasProduct ? '' : 'no-product'}">
    <thead><tr><th>#</th><th>מועד</th><th>אופן</th><th>נושא</th>${hasProduct ? '<th class="st-product">תוצר</th>' : ''}<th>אחראי/ת</th></tr></thead>
    <tbody>${list.map(s => sessionRow(s, focusDate, showContent)).join('')}</tbody>
  </table></div>`;
}

/* ---- העתקה מעוצבת: HTML עם סגנון מוטבע, להדבקה בדוקס/ג'ימייל. כך אפשר לעדכן מסמך קיים (והקישור שכבר יצא נשאר חי)
   במקום ליצור קובץ חדש. שורת מפגש צבועה לפי אופן המפגש. ---- */
const DOC_FONT = "font-family:'Rubik',Arial,sans-serif;text-decoration:none;";
const DOC_LOGO = 'https://chepti.com/tasks/pub/dreamers-logo.png';
const MODE_FILL = { online: '#E8F0FE', async: '#FFF1DC', physical: '#E4F5E8', hybrid: '#F0E9FA' };
const MODE_DOC_LABEL = { online: 'סינכרוני – מקוון', async: 'א-סינכרוני', physical: 'פנים אל פנים', hybrid: 'היברידי' };
const LRM = '‎';

function docHeaderHtml(c, kind, metaExtra) {
  const meta = [c.number ? `מס' השתלמות ${esc(c.number)}` : '', 'מנחה: חפציה בן ארצי', metaExtra].filter(Boolean).join('  ·  ');
  // בלי טבלת כותרת ובלי קישורים בגוף המסמך: בהדבקה לדוקס הלוגו נחתך והכול נצבע ככחול עם קו תחתון
  return `
  <p dir="rtl" style="margin:0 0 6pt 0;text-align:right"><img src="${DOC_LOGO}" width="120" height="79" alt="חולמים תקשוב"></p>
  <p dir="rtl" style="margin:0;${DOC_FONT}font-size:9pt;font-weight:bold;color:#F5A31A;text-decoration:none">מסמך למשתלמים</p>
  <p dir="rtl" style="margin:0 0 2pt 0;${DOC_FONT}font-size:20pt;font-weight:bold;color:#1f2430;text-decoration:none">${kind}</p>
  <p dir="rtl" style="margin:0;${DOC_FONT}font-size:13pt;font-weight:bold;color:#12788A;text-decoration:none">${esc(c.name)}</p>
  <p dir="rtl" style="margin:3pt 0 8pt 0;${DOC_FONT}font-size:9pt;color:#5b6475;text-decoration:none">${meta}</p>`;
}
const DOC_FOOT = `<p dir="rtl" style="margin:8pt 0 0 0;${DOC_FONT}font-size:8.5pt;color:#5b6475;text-align:center;text-decoration:none">חולמים תקשוב  ·  chepti.com</p>`;

function syllabusDesignHtml(c) {
  const list = courseSessions(c).slice().sort((a, b) => (+a.n || 0) - (+b.n || 0));
  const th = 'background:#12788A;color:#fff;font-weight:bold;font-size:9.5pt;text-align:center;padding:3pt;border:1.5pt solid #fff;' + DOC_FONT;
  const rows = list.map(s => {
    const fill = MODE_FILL[s.mode] || '#F2F8F9';
    const when = s.date
      ? `${DAY_SHORT[new Date(s.date + 'T12:00:00').getDay()]}׳ ${LRM}${s.date.split('-').reverse().join('/')}${LRM}${s.from ? ` · ${LRM}${s.from}${s.to ? '–' + s.to : ''}${LRM}` : ''}`
      : (s.date_text || 'לתיאום') + (s.from ? ` · ${LRM}${s.from}${s.to ? '–' + s.to : ''}${LRM}` : '');
    const place = (s.mode_text || '').split(/\s*[–·]\s*/).map(p => p.trim())
      .filter(p => p && !/^(סינכרוני|א-?סינכרוני|אסינכרוני|וירטואלי|מקוון|פנים אל פנים|פא"פ|סדנה|זום)$/.test(p)).join(' · ');
    const cell = (extra, inner) => `<td dir="rtl" style="background:${fill};vertical-align:middle;padding:3pt 5pt;border:1.5pt solid #fff;${DOC_FONT}${extra}">${inner}</td>`;
    return `<tr>${cell('width:6%;text-align:center;font-weight:bold;font-size:10.5pt;color:#12788A;', esc(s.n))}
      ${cell('width:24%;font-weight:bold;font-size:9pt;', esc(when))}
      ${cell('width:16%;font-size:9pt;', esc(MODE_DOC_LABEL[s.mode] || '') + (place ? `<br><span style="font-size:8pt;color:#5b6475">${esc(place)}</span>` : ''))}
      ${cell('font-size:9.5pt;line-height:1.3;', esc(String(s.topic || '').split(' • ')[0].split(/\.\s/)[0].replace(/\.$/, '')))}</tr>`;
  }).join('');
  const used = [...new Set(list.map(s => s.mode).filter(Boolean))];
  const legend = used.length ? `<p style="margin:6pt 0 0 0;${DOC_FONT}font-size:8.5pt;color:#5b6475">${used.map(k =>
    `<span style="background:${MODE_FILL[k]}">&nbsp;&nbsp;&nbsp;&nbsp;</span> ${MODE_DOC_LABEL[k]}`).join('&nbsp;&nbsp;&nbsp;&nbsp;')}</p>` : '';
  return `<div dir="rtl" style="${DOC_FONT}">${docHeaderHtml(c, 'סילבוס ההשתלמות', `${list.length} מפגשים`)}
  <p style="margin:0">&nbsp;</p>
  <table dir="rtl" style="width:100%;border-collapse:collapse"><tbody>
    <tr><td style="${th}">מפגש</td><td style="${th}">מועד</td><td style="${th}">אופן</td><td style="${th}">נושא</td></tr>
    ${rows}</tbody></table>${legend}
  <p style="margin:8pt 0 0 0;${DOC_FONT}font-size:8.5pt;color:#5b6475;text-align:center">הסילבוס עשוי להתעדכן; הגרסה העדכנית תמיד בקישור זה</p>${DOC_FOOT}</div>`;
}

function assignmentDesignHtml(c) {
  const r = courseRubric(c);
  const lines = String(c.assignment || '').split('\n').map(s => s.trim()).filter(Boolean);
  const body = lines.map(l => `<p style="margin:0 0 5pt 0;${DOC_FONT}font-size:11pt;line-height:1.5">${esc(l)}</p>`).join('');
  let table = '';
  if (r && r.rows) {
    const H = r.headers, fills = { 'בסיסי': '#FDECEA', 'בינוני': '#FFF6DD', 'מיטבי': '#E6F5EA' };
    const th = 'background:#12788A;color:#fff;font-weight:bold;font-size:10.5pt;text-align:center;padding:5pt;border:2pt solid #fff;' + DOC_FONT;
    table = `<table dir="rtl" style="width:100%;border-collapse:collapse"><tbody>
      <tr>${H.map(h => `<td style="${th}">${esc(h)}</td>`).join('')}</tr>
      ${r.rows.map(row => `<tr>${row.map((cell, i) => {
        const bg = fills[H[i]] || '#F2F8F9', w = /^\d+%$/.test(cell);
        return `<td dir="rtl" style="background:${bg};${DOC_FONT}vertical-align:${w ? 'middle' : 'top'};padding:5pt;border:2pt solid #fff;font-size:${i === 0 ? 10.5 : w ? 12 : 9.5}pt;${i === 0 ? 'font-weight:bold;' : ''}${w ? 'font-weight:bold;text-align:center;color:#12788A;' : ''}">${esc(cell)}</td>`;
      }).join('')}</tr>`).join('')}</tbody></table>`;
  } else if (r && r.text) table = `<p style="${DOC_FONT}font-size:10pt">${esc(r.text)}</p>`;
  const h2 = t => `<p style="margin:16pt 0 6pt 0;${DOC_FONT}font-size:14pt;font-weight:bold;color:#12788A">${t}</p>`;
  return `<div dir="rtl" style="${DOC_FONT}">${docHeaderHtml(c, 'מטלת סיכום', '')}
  ${h2('מה צריך להגיש')}${body}${table ? h2('מחוון הערכה') + table : ''}
  <p style="margin:18pt 0 0 0;${DOC_FONT}font-size:13pt;font-weight:bold;color:#12788A;text-align:center">בהצלחה רבה!</p>${DOC_FOOT}</div>`;
}

/* Chrome מנקה HTML בהעתקה ומזריק לטקסט את הרקע של האפליקציה, ובדוקס זה נראה כסימון צבע על כל מילה
   (ובכותרות לבנות על טורקיז — לא קריא). לכן כל טקסט נעטף ב-span עם רקע וצבע מפורשים שווים לרקע התא. */
function pinColors(html) {
  const d = new DOMParser().parseFromString('<body>' + html + '</body>', 'text/html');
  const up = (el, prop, dflt) => {
    for (let e = el; e && e.nodeType === 1 && e.tagName !== 'BODY'; e = e.parentElement) {
      const v = prop === 'bg' ? (e.style.backgroundColor || '') : (e.style.color || '');
      if (v && v !== 'transparent') return v;
    }
    return dflt;
  };
  const w = d.createTreeWalker(d.body, NodeFilter.SHOW_TEXT), nodes = [];
  while (w.nextNode()) if (w.currentNode.nodeValue.trim()) nodes.push(w.currentNode);
  nodes.forEach(n => {
    const p = n.parentElement, sp = d.createElement('span');
    sp.style.backgroundColor = up(p, 'bg', '#ffffff');
    sp.style.color = up(p, 'fg', '#1f2430');
    n.replaceWith(sp); sp.appendChild(n);
  });
  d.querySelectorAll('p,div').forEach(e => { if (!e.style.backgroundColor) e.style.backgroundColor = '#ffffff'; });
  return d.body.innerHTML;
}

function copyHtml(html, text, msg) {
  html = pinColors(html);
  if (navigator.clipboard && window.ClipboardItem) {
    navigator.clipboard.write([new ClipboardItem({
      'text/plain': new Blob([text], { type: 'text/plain' }),
      'text/html': new Blob([html], { type: 'text/html' }),
    })]).then(() => toast(msg)).catch(() => toast('ההעתקה נחסמה בדפדפן'));
  } else toast('הדפדפן לא תומך בהעתקה מעוצבת');
}

function courseSyllabusHtml(c, opts) {
  const st = courseStats(c), list = courseSessions(c);
  const allMine = st.total > 0 && st.mine === st.total;
  const anyContent = list.some(s => s.content);
  return `
    <div class="resp-banner ${allMine ? 'ok' : 'partial'}">
      ${ic(allMine ? 'check' : 'users', 16)}
      <span>${!st.total ? 'עוד לא הוזנו מפגשים'
        : allMine ? `כל ${st.total} המפגשים באחריותי`
        : `באחריותי <b>${st.mine}</b> מתוך ${st.total} מפגשים`}${st.hours ? ` · ${st.hours} שעות אקדמיות` : ''}</span>
      ${c.group_url ? `<button type="button" class="pill-toggle small" data-cm-link="${esc(c.group_url)}" data-msg="קישור הקבוצה בחומר פתוח הועתק" title="העתקת קישור ההצטרפות לקבוצה בחומר פתוח">${ic('users', 13)} חומר פתוח</button>` : ''}
      ${c.whatsapp_url ? `<button type="button" class="pill-toggle small" data-cm-link="${esc(c.whatsapp_url)}" data-msg="קישור קבוצת הווטסאפ הועתק" title="העתקת קישור ההצטרפות לקבוצת הווטסאפ">${ic('messageCircle', 13)} וואטסאפ</button>` : ''}
      ${anyContent ? `<button type="button" class="pill-toggle small ${COURSE_UI.showContent ? 'on' : ''}" id="cm-content" title="להציג גם את תוכן כל מפגש">${ic('listTodo', 13)} תוכן</button>` : ''}
      <button type="button" class="btn btn-ghost" id="cm-copy-doc" title="סילבוס מעוצב (לוגו, צבע לפי אופן המפגש) — להדבקה בדוקס או במייל">${ic('fileText', 14)} העתקה מעוצבת</button>
      <button type="button" class="btn btn-ghost resp-copy" id="cm-copy" title="כל הסילבוס כטקסט, להדבקה בשיחה עם הבינה">${ic('copy', 14)} העתקה</button>
    </div>
    ${sessionTable(list, opts.focusDate, COURSE_UI.showContent)}
    ${c.summary ? `<p class="course-summary course-summary-foot">${esc(c.summary)}</p>` : ''}
    <label class="cell full course-note">
      <span class="cell-label">${ic('pencil', 12)} הערה קטנה</span>
      <textarea id="cm-notes" rows="2" placeholder="מה חשוב לזכור על ההשתלמות הזו?">${esc(c.notes || '')}</textarea>
    </label>`;
}
function bindCourseSyllabus(c) {
  const ta = $('#cm-notes');
  ta.onblur = async () => {
    const fresh = courseById(c.id);
    if (ta.value.trim() === ((fresh && fresh.notes) || '').trim()) return;
    if (await saveCourse({ id: c.id, notes: ta.value.trim() })) toast('ההערה נשמרה');
  };
  $('#cm-copy').onclick = () => copyText(courseToText(c), 'הסילבוס הועתק');
  $('#cm-copy-doc').onclick = () => copyHtml(syllabusDesignHtml(c), courseToText(c), 'הסילבוס המעוצב הועתק — הדביקי בדוקס');
  $$('#modal [data-cm-link]').forEach(b => b.onclick = () => copyText(b.dataset.cmLink, b.dataset.msg));
  const tg = $('#cm-content');
  if (tg) tg.onclick = () => { COURSE_UI.showContent = !COURSE_UI.showContent; openCourse(c.id, 'syl', lastCourseOpts); };
  $$('#modal tr[data-sess]').forEach(tr => tr.onclick = () => openSessionSheet(c.id, tr.dataset.sess));
  const f = $('#modal tr.focus');
  if (f) f.scrollIntoView({ block: 'center' });
}

function rubricHtml(r) {
  if (!r) return `<div class="fu-empty">עוד לא הוזן מחוון — אפשר להוסיף בעריכה</div>`;
  if (r.text) return `<div class="doc-text">${esc(r.text)}</div>`;
  return `<div class="rubric-wrap"><table class="rubric">
    <thead><tr>${r.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
    <tbody>${r.rows.map(row => `<tr>${row.map((cell, i) =>
      `<td class="${i === 0 ? 'rb-crit' : /^\d+%$/.test(cell) ? 'rb-w' : ''}">${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>`;
}
function courseAssignmentHtml(c) {
  return `
    ${c.assignment_url ? `
    <div class="welcome-actions" style="margin:0 0 14px">
      <a class="btn btn-ghost" href="${esc(c.assignment_url)}" target="_blank" rel="noopener">${ic('fileText', 15)} פתיחת מסמך המטלה המעוצב</a>
      <button type="button" class="btn btn-ghost" data-cm-link="${esc(c.assignment_url)}" data-msg="קישור מסמך המטלה הועתק">${ic('copy', 15)} העתקת הקישור</button>
    </div>` : ''}
    ${c.assignment ? `<div class="welcome-actions" style="margin:0 0 14px"><button type="button" class="btn btn-ghost" id="cm-copy-asg-doc" title="מטלה ומחוון מעוצבים — להדבקה בדוקס">${ic('fileText', 15)} העתקה מעוצבת (לדוקס)</button></div>` : ''}
    <div class="doc-block">
      <div class="doc-title">${ic('fileText', 16)} מטלת הסיכום והדרישות
        ${c.assignment ? `<button type="button" class="icon-btn" data-cm-copy="asg" title="העתקת המטלה">${ic('copy', 15)}</button>` : ''}</div>
      ${c.assignment ? `<div class="doc-text">${esc(c.assignment)}</div>` : `<div class="fu-empty">עוד לא הוזנה מטלה — אפשר להוסיף בעריכה</div>`}
    </div>
    <div class="doc-block">
      <div class="doc-title">${ic('listTodo', 16)} מחוון
        ${c.rubric ? `<button type="button" class="icon-btn" data-cm-copy="rub" title="העתקת המחוון">${ic('copy', 15)}</button>` : ''}</div>
      ${rubricHtml(courseRubric(c))}
    </div>`;
}
function bindCourseAssignment(c) {
  const dz = $('#cm-copy-asg-doc');
  if (dz) dz.onclick = () => copyHtml(assignmentDesignHtml(c), `${c.assignment}\n\n${rubricToText(courseRubric(c))}`, 'המטלה והמחוון המעוצבים הועתקו — הדביקי בדוקס');
  $$('#modal [data-cm-link]').forEach(b => b.onclick = () => copyText(b.dataset.cmLink, b.dataset.msg));
  $$('#modal [data-cm-copy]').forEach(b => b.onclick = () =>
    copyText(b.dataset.cmCopy === 'asg' ? c.assignment : rubricToText(courseRubric(c)),
             b.dataset.cmCopy === 'asg' ? 'המטלה הועתקה' : 'המחוון הועתק'));
}

const WELCOME_FIELDS = [
  ['number', "מס' השתלמות", ''], ['meet_url', 'קישור למפגשים', 'ltr'], ['classroom_url', 'קלאסרום', 'ltr'],
  ['group_url', 'קבוצה בחומר פתוח', 'ltr'], ['whatsapp_url', 'קבוצת וואטסאפ', 'ltr'], ['syllabus_url', 'קישור לסילבוס', 'ltr'],
  ['assignment_url', 'קישור למטלת סיכום', 'ltr'], ['status_url', 'קישור לסטטוס (נוכחות ומטלות)', 'ltr'],
];
function courseWelcomeHtml(c) {
  const saved = COURSE_UI.welcome[c.id];
  const text = saved != null ? saved : (c.welcome || buildWelcome(c));
  return `
    <p class="course-summary">הנוסח נבנה מהשדות שלמטה ואפשר לערוך אותו חופשית. הקישורים נשארים לחיצים בהדבקה ב-Gmail.</p>
    <div class="welcome-fields">
      ${WELCOME_FIELDS.map(([k, label, dir]) => `
        <label class="cell"><span class="cell-label">${ic(k === 'number' ? 'star' : 'monitor', 12)} ${label}</span>
          <input type="text" data-wf="${k}" value="${esc(c[k] || '')}" ${dir ? 'dir="ltr"' : ''}></label>`).join('')}
    </div>
    <div class="welcome-missing" id="cw-missing"></div>
    <textarea id="cw-text" class="welcome-text" rows="12">${esc(text)}</textarea>
    <div class="welcome-actions">
      <button type="button" class="btn btn-primary" id="cw-copy">${ic('copy', 15)} העתקת המייל</button>
      <button type="button" class="btn btn-ghost" id="cw-rebuild" title="לבנות את הנוסח מחדש מהשדות (מוחק עריכה ידנית)">${ic('refresh', 15)} בנייה מחדש</button>
      <button type="button" class="btn btn-ghost" id="cw-save">${ic('check', 15)} שמירה</button>
    </div>
    <details class="welcome-sig">
      <summary>חתימה קבועה (לכל המיילים)</summary>
      <textarea id="cw-sig" rows="4">${esc(welcomeSignature())}</textarea>
      <button type="button" class="btn btn-ghost" id="cw-sig-save">שמירת החתימה</button>
    </details>`;
}
function bindCourseWelcome(c) {
  const work = {}; WELCOME_FIELDS.forEach(([k]) => { work[k] = c[k] || ''; });
  const ta = $('#cw-text');
  let manual = !!c.welcome || COURSE_UI.welcome[c.id] != null;
  const grow = () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight + 2, 560) + 'px'; };
  const cur = () => ({ ...c, ...work });
  const showMissing = () => {
    const m = welcomeMissing(cur());
    $('#cw-missing').innerHTML = m.length
      ? `<span class="tag t-peach">${ic('hourglass', 11)}חסר בנוסח</span> ${m.map(x => `<span class="tag t-gray">${esc(x)}</span>`).join(' ')}`
      : `<span class="tag t-teal">${ic('check', 11)}כל הפרטים מולאו</span>`;
  };
  const rebuild = () => { ta.value = buildWelcome(cur()); manual = false; delete COURSE_UI.welcome[c.id]; grow(); };
  showMissing(); grow();
  $$('#modal [data-wf]').forEach(inp => inp.oninput = () => {
    work[inp.dataset.wf] = inp.value.trim();
    showMissing();
    if (!manual) { ta.value = buildWelcome(cur()); grow(); }   // עריכה ידנית לא נדרסת
  });
  ta.oninput = () => { manual = true; COURSE_UI.welcome[c.id] = ta.value; grow(); };
  $('#cw-rebuild').onclick = () => { rebuild(); toast('הנוסח נבנה מחדש מהשדות'); };
  $('#cw-copy').onclick = () => {
    const m = welcomeMissing(cur());
    copyRich(ta.value, m.length ? `הועתק — שימי לב, חסר: ${m.join(', ')}` : 'המייל הועתק');
  };
  $('#cw-save').onclick = async () => {
    const payload = { id: c.id, welcome: manual ? ta.value : '' };
    WELCOME_FIELDS.forEach(([k]) => { if (work[k] !== (c[k] || '')) payload[k] = work[k]; });
    if (await saveCourse(payload)) { delete COURSE_UI.welcome[c.id]; toast('נשמר'); openCourse(c.id, 'wel'); }
  };
  $('#cw-sig-save').onclick = async () => {
    try {
      const r = await api('setting_set', { key: 'welcome_signature', value: $('#cw-sig').value.trim() });
      DATA.settings.welcome_signature = r.value; saveCache();
      if (!manual) rebuild();
      toast('החתימה נשמרה');
    } catch (e) { toast(e.isNetwork ? 'אין רשת כרגע' : 'אופס — ' + e.message); }
  };
}

/* ---- תיאור לקבוצת הווצפ: נבנה מאותם שדות, מתאים לשדה "תיאור הקבוצה" בוואטסאפ ---- */
function buildWhatsappDesc(c) {
  const first = courseSessions(c).filter(s => s.date).sort((a, b) => a.date.localeCompare(b.date))[0];
  const when = first
    ? `${shortDate(first.date)} יום ${DAY_NAMES[new Date(first.date + 'T12:00:00').getDay()]}${first.from ? ' בשעה ' + first.from : ''}`
    : '';
  const L = [c.name];
  if (c.number) L.push(`מס' השתלמות ${c.number}`);
  if (when) L.push(`תחילת המפגשים: ${when}`);
  L.push('');
  if (c.meet_url) L.push(`קישור למפגשים: ${c.meet_url}`);
  if (c.classroom_url) L.push(`קלאסרום (הקלטות, הודעות ומצגות): ${c.classroom_url}`);
  L.push(`אתר הקורס (יחידות וחומרי לימוד): ${COURSE_SITE}`);
  if (c.group_url) L.push(`חומר פתוח, להגשת תוצרים ולהקלטות: ${c.group_url}`);
  if (c.status_url) L.push(`סטטוס אישי (נוכחות ומטלות): ${c.status_url}`);
  if (c.syllabus_url) L.push(`סילבוס ולוח מפגשים: ${c.syllabus_url}`);
  return L.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
function courseWhatsappHtml(c) {
  return `
    <p class="course-summary">תיאור לשדה "תיאור הקבוצה" בוואטסאפ, נבנה מהשדות של ההשתלמות (קישור למפגשים, חומר פתוח וכו'). אפשר לערוך אותו חופשית לפני ההעתקה.</p>
    <textarea id="cwa-text" class="welcome-text" rows="8">${esc(buildWhatsappDesc(c))}</textarea>
    <div class="welcome-actions">
      <button type="button" class="btn btn-primary" id="cwa-copy">${ic('copy', 15)} העתקת התיאור</button>
      <button type="button" class="btn btn-ghost" id="cwa-rebuild" title="לבנות מחדש מהשדות">${ic('refresh', 15)} בנייה מחדש</button>
    </div>`;
}
function bindCourseWhatsapp(c) {
  const ta = $('#cwa-text');
  const grow = () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight + 2, 420) + 'px'; };
  grow(); ta.oninput = grow;
  $('#cwa-copy').onclick = () => copyText(ta.value, 'התיאור הועתק');
  $('#cwa-rebuild').onclick = () => { ta.value = buildWhatsappDesc(c); grow(); toast('התיאור נבנה מחדש'); };
}

/* ---- רשימת ההשתלמויות ---- */
function openCoursesList() {
  const list = coursesList().slice().sort((a, b) => (courseFirstDate(a) || '9999').localeCompare(courseFirstDate(b) || '9999'));
  const linked = c => trainingsList().filter(t => t.course_id == c.id).length;
  openModal(`
    <h3>${ic('graduationCap', 20)} ההשתלמויות שלי <span class="count">${list.length}</span></h3>
    <div class="course-list">
      ${list.map(c => {
        const st = courseStats(c), fd = courseFirstDate(c), n = linked(c);
        return `
        <button type="button" class="course-row" data-open-course="${c.id}">
          <span class="course-row-title">${esc(c.name)}</span>
          <span class="course-row-meta">
            <span class="tag t-lilac">${ic('calendar', 11)}${fd ? 'מתחילה ' + shortDate(fd) : 'בלי תאריך'}</span>
            <span class="tag ${st.mine === st.total ? 't-teal' : 't-rose'}">${ic('users', 11)}${st.mine === st.total ? `${st.total} מפגשים` : `שלי ${st.mine} מתוך ${st.total}`}</span>
            ${n ? `<span class="tag t-sky">${ic('presentation', 11)}${n} הדרכות מקושרות</span>` : ''}
          </span>
        </button>`;
      }).join('') || '<div class="fu-empty">עוד אין השתלמויות</div>'}
    </div>
    <div class="sheet-actions">
      <button class="btn btn-ghost" id="cl-close">סגירה</button>
      <button class="btn btn-primary" id="cl-new">${ic('plus', 16)} השתלמות חדשה</button>
    </div>`);
  $('#modal').classList.add('modal-wide');
  $('#cl-close').onclick = closeModal;
  $('#cl-new').onclick = () => openCourseEditor(null);
  $('#modal-backdrop').onclick = e => { if (e.target === $('#modal-backdrop')) closeModal(); };
  $$('#modal [data-open-course]').forEach(b => b.onclick = () => openCourse(+b.dataset.openCourse));
}

/* ---- עורך השתלמות (מודאל, עם טיוטה מקומית משלו) ---- */
let COURSE_EDIT = null;
function courseEditorDirty() {
  if (!COURSE_EDIT) return false;
  try { return JSON.stringify(COURSE_EDIT.collect()) !== COURSE_EDIT.base; } catch (e) { return false; }
}
function openCourseEditor(id) {
  const base = id != null ? courseById(id) : null;
  const c = base ? { ...base } : { client_id: 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), name: '' };
  let sess = base ? courseSessions(base).map(s => ({ ...s })) : [];
  const v = f => esc(c[f] || '');
  const cell = (f, label, icon, cls = '', ltr = false) => `
    <label class="cell ${cls}"><span class="cell-label">${ic(icon, 12)} ${label}</span>
      <input type="text" id="ce-${f}" value="${v(f)}" ${ltr ? 'dir="ltr"' : ''}></label>`;
  const area = (f, label, icon, ph = '', rows = 3, val = null) => `
    <label class="cell full"><span class="cell-label">${ic(icon, 12)} ${label}</span>
      <textarea id="ce-${f}" rows="${rows}" placeholder="${esc(ph)}">${val != null ? esc(val) : v(f)}</textarea></label>`;
  const divider = (icon, label) => `<div class="sheet-divider"><span>${ic(icon, 14)} ${label}</span></div>`;

  openModal(`
    <h3>${ic('graduationCap', 20)} ${base ? 'עריכת השתלמות' : 'השתלמות חדשה'}</h3>
    <div id="ce-draft-slot"></div>
    <div class="ce-form">
      <div class="tgrid c2">
        ${cell('name', 'שם ההשתלמות', 'graduationCap', 'ce-wide')}
        ${cell('number', "מס' השתלמות", 'star')}
      </div>
      ${area('summary', 'תיאור כללי', 'listTodo', 'קהל, ימים, היקף, הערות על המפגשים', 2)}
      ${divider('monitor', 'קישורים (לנוסח ברוכים הבאים)')}
      <div class="tgrid c2">
        ${cell('syllabus_url', 'סילבוס', 'fileText', '', true)}
        ${cell('assignment_url', 'מטלת סיכום (מסמך)', 'listTodo', '', true)}
        ${cell('meet_url', 'קישור למפגשים', 'monitor', '', true)}
        ${cell('classroom_url', 'קלאסרום', 'graduationCap', '', true)}
        ${cell('group_url', 'קבוצה בחומר פתוח', 'users', '', true)}
        ${cell('whatsapp_url', 'קבוצת וואטסאפ', 'messageCircle', '', true)}
        ${cell('status_url', 'קישור לסטטוס (למשתלמים)', 'checkCircle', '', true)}
        ${cell('status_view_url', 'קישור צפייה בניהול הסטטוס (למוביל/ת ההשתלמות)', 'eye', '', true)}
      </div>
      ${divider('smile', 'מידע כללי על ההשתלמות')}
      ${area('audience', 'מאפייני הקהל וידע קודם', 'smile', '', 2)}
      ${area('equipment', 'ציוד נדרש למשתלמים', 'laptop', '', 2)}
      <div class="tgrid c2">
        ${cell('people_count', 'כמה משתתפים', 'user')}
        ${cell('place', 'מקום / פלטפורמה', 'mapPin')}
        ${cell('contact_name', 'איש קשר', 'user')}
        ${cell('contact_role', 'תפקיד', 'star')}
        ${cell('contact_phone', 'טלפון', 'phone')}
        ${cell('contact_email', 'מייל', 'mail', '', true)}
      </div>
      ${divider('calendar', 'מפגשים')}
      <div id="ce-sess" class="ce-sess"></div>
      <button type="button" class="btn btn-ghost" id="ce-addsess">${ic('plus', 15)} מפגש</button>
      ${divider('fileText', 'מטלה ומחוון')}
      ${area('assignment', 'מטלת הסיכום והדרישות', 'fileText', '', 5)}
      ${area('rubric', 'מחוון', 'listTodo', 'שורה לכל קריטריון, העמודות מופרדות ב-" | " — השורה הראשונה היא הכותרות', 6, rubricToText(courseRubric(c)))}
      ${area('notes', 'הערה קטנה', 'pencil', '', 2)}
    </div>
    <div class="sheet-actions">
      ${base ? `<button class="btn btn-danger" id="ce-delete" title="מחיקת ההשתלמות">${ic('trash', 17)}</button>` : ''}
      <button class="btn btn-ghost" id="ce-cancel">ביטול</button>
      <button class="btn btn-primary" id="ce-save">${base ? 'שמירה' : 'הוספה'}</button>
    </div>`);
  $('#modal').classList.add('modal-wide');

  const modeOpts = m => '<option value="">אופן…</option>' +
    Object.entries(SMODE).map(([k, x]) => `<option value="${k}" ${m === k ? 'selected' : ''}>${x.label}</option>`).join('');
  const sessRow = (s, i) => `
    <div class="se-row ${sessionIsMine(s) ? '' : 'not-mine'}" data-si="${i}">
      <div class="se-line">
        <input type="text" data-f="n" class="se-num" inputmode="numeric" title="מספר המפגש ברצף ההשתלמות" value="${esc(s.n || i + 1)}">
        <input type="date" data-f="date" value="${esc(s.date || '')}">
        <input type="time" data-f="from" value="${esc(s.from || '')}">
        <input type="time" data-f="to" value="${esc(s.to || '')}">
        <select data-f="mode">${modeOpts(s.mode || '')}</select>
        <input type="text" data-f="hours" class="se-hours" inputmode="decimal" placeholder="שעות אק׳" value="${esc(s.hours || '')}">
        <button type="button" class="icon-btn" data-sdel title="הסרת המפגש">${ic('x', 15)}</button>
      </div>
      <input type="text" data-f="topic" placeholder="נושא המפגש" value="${esc(s.topic || '')}">
      <div class="se-line">
        <input type="text" data-f="facilitator" placeholder="מנחה" value="${esc(s.facilitator || '')}">
        <input type="text" data-f="date_text" placeholder='מועד חופשי, למשל "לתיאום"' value="${esc(s.date_text || '')}">
        <button type="button" class="pill-toggle small ${sessionIsMine(s) ? 'on' : ''}" data-smine title="האם המפגש באחריותי">${ic(sessionIsMine(s) ? 'check' : 'users', 13)} ${sessionIsMine(s) ? 'באחריותי' : 'לא באחריותי'}</button>
      </div>
      <details class="se-more"><summary>תוכן ותוצר</summary>
        <textarea data-f="content" rows="2" placeholder="תוכן המפגש">${esc(s.content || '')}</textarea>
        <textarea data-f="product" rows="2" placeholder="תוצר להגשה">${esc(s.product || '')}</textarea>
      </details>
    </div>`;
  const renderSess = () => {
    // המספר הוא של הרצף המלא של ההשתלמות (למשל 1,3,5,11) — ממספרים רק מפגש בלי מספר
    sess.forEach((s, i) => { if (!s.n) s.n = i + 1; });
    $('#ce-sess').innerHTML = sess.map(sessRow).join('') || '<div class="fu-empty">אין מפגשים עדיין</div>';
  };
  renderSess();

  const onField = e => {
    const el = e.target, row = el.closest('[data-si]');
    if (!row || !el.dataset.f) return;
    let val = el.value;
    if (el.dataset.f === 'hours') val = val.trim() === '' ? null : (parseFloat(val) || null);
    if (el.dataset.f === 'n') val = parseInt(val, 10) || '';
    sess[+row.dataset.si][el.dataset.f] = val;
  };
  const box = $('#ce-sess');
  box.oninput = onField; box.onchange = onField;
  box.onclick = e => {
    const row = e.target.closest('[data-si]'); if (!row) return;
    const i = +row.dataset.si;
    if (e.target.closest('[data-sdel]')) { sess.splice(i, 1); renderSess(); touchCourse(); }
    else if (e.target.closest('[data-smine]')) { sess[i].mine = !sessionIsMine(sess[i]); renderSess(); touchCourse(); }
  };
  $('#ce-addsess').onclick = () => {
    sess.push({ n: Math.max(0, ...sess.map(x => +x.n || 0)) + 1, date: '', date_text: '', from: '', to: '', hours: null, mode: '', mode_text: '', topic: '', content: '', product: '', facilitator: '', mine: true });
    renderSess(); touchCourse();
    const last = $('#ce-sess [data-si]:last-child [data-f="topic"]'); if (last) last.focus();
  };

  const TXT = ['name', 'number', 'summary', 'syllabus_url', 'meet_url', 'classroom_url', 'group_url', 'whatsapp_url', 'status_url', 'status_view_url', 'assignment_url', 'assignment', 'rubric', 'notes',
    'audience', 'equipment', 'people_count', 'place', 'contact_name', 'contact_role', 'contact_phone', 'contact_email'];
  const collect = () => {
    const o = {};
    TXT.forEach(f => { const el = $('#ce-' + f); if (el) o[f] = el.value.trim(); });
    o.sessions = sess.map(s => ({ ...s }));
    return o;
  };
  const apply = d => {
    TXT.forEach(f => { const el = $('#ce-' + f); if (el && d[f] !== undefined) el.value = d[f]; });
    if (Array.isArray(d.sessions)) { sess = d.sessions.map(s => ({ ...s })); renderSess(); }
  };

  const draftId = id != null ? id : 'new';
  COURSE_EDIT = { collect, base: null, timer: null };
  COURSE_EDIT.base = JSON.stringify(collect());
  function touchCourse() {
    clearTimeout(COURSE_EDIT && COURSE_EDIT.timer);
    if (!COURSE_EDIT) return;
    COURSE_EDIT.timer = setTimeout(() => {
      if (courseEditorDirty()) saveFormDraft('course', draftId, COURSE_EDIT.collect());
    }, 400);
  }
  $('#modal').oninput = touchCourse; $('#modal').onchange = touchCourse;

  const existing = loadFormDraft('course', draftId);
  if (existing && JSON.stringify(existing.data) !== COURSE_EDIT.base) {
    apply(existing.data);
    $('#ce-draft-slot').innerHTML = draftBanner(existing.at);
    $('#draft-drop').onclick = () => {
      clearFormDraft('course', draftId);
      COURSE_EDIT = null;
      openCourseEditor(id);
      toast('הטיוטה נמחקה — חזרנו למה שנשמר');
    };
  }

  const finish = () => { COURSE_EDIT = null; $('#modal').oninput = null; $('#modal').onchange = null; };
  const cancel = () => {
    if (courseEditorDirty()) { saveFormDraft('course', draftId, COURSE_EDIT.collect()); toast('נשמרה טיוטה מקומית — התוכן יחזור בפתיחה הבאה'); }
    finish();
    if (base) openCourse(base.id); else closeModal();
  };
  $('#ce-cancel').onclick = cancel;
  // לחיצה על הרקע לא סוגרת טופס עם שינויים — זה מה שאיבד תוכן בעבר
  $('#modal-backdrop').onclick = e => {
    if (e.target !== $('#modal-backdrop')) return;
    if (courseEditorDirty()) { toast('יש שינויים שלא נשמרו — שמירה, או ביטול כדי לצאת'); return; }
    finish(); closeModal();
  };
  $('#ce-save').onclick = async () => {
    const d = collect();
    if (!d.name) { $('#ce-name').focus(); toast('צריך שם להשתלמות'); return; }
    const payload = { ...d, rubric: rubricFromText(d.rubric) };
    if (base) payload.id = base.id; else payload.client_id = c.client_id;
    const saved = await saveCourse(payload);
    if (!saved) return;                       // נשארים בטופס, שום דבר לא אבד
    clearFormDraft('course', draftId);
    finish(); render();
    toast('נשמר');
    openCourse(saved.id);
  };
  const del = $('#ce-delete');
  if (del) {
    let armed = null;
    del.onclick = async () => {
      if (!armed) {
        del.classList.add('armed'); del.innerHTML = `${ic('trash', 16)} בטוחה? לחצי שוב`;
        armed = setTimeout(() => { armed = null; del.classList.remove('armed'); del.innerHTML = ic('trash', 17); }, 3500);
        return;
      }
      clearTimeout(armed);
      try {
        await api('course_delete', { id: base.id });
        DATA.courses = DATA.courses.filter(x => x.id != base.id);
        DATA.trainings.forEach(t => { if (t.course_id == base.id) t.course_id = null; });
        saveCache(); clearFormDraft('course', draftId); finish(); closeModal(); render();
        toast('ההשתלמות נמחקה (ההדרכות המקושרות נשארו)');
      } catch (e) { toast(e.isNetwork ? 'אין רשת כרגע' : 'אופס — ' + e.message); }
    };
  }
  $('#ce-name').focus();
}

/* שלושת כפתורי ההשתלמות — מופיעים בכרטיס ובגיליון ההדרכה כשיש שיוך */
function courseButtons(c, { cls = 'pill-toggle small', date = '' } = {}) {
  return [['ov', 'home', 'עמוד ההשתלמות'], ['syl', 'graduationCap', 'סילבוס'], ['asg', 'fileText', 'מטלה ומחוון'], ['wel', 'mail', 'ברוכים הבאים'], ['wa', 'messageCircle', 'תיאור לווצפ']]
    .map(([k, i, l]) => `<button type="button" class="${cls}" data-course-open="${k}" data-course="${c.id}" data-cdate="${esc(date)}" title="${esc(c.name)}">${ic(i, 13)} ${l}</button>`).join('');
}

/* ---------- גיליון עריכת הדרכה ---------- */
function openTrainingSheet(id, prefill) {
  const t = id != null
    ? { ...trainingsList().find(x => x.id == id) }
    : { client_id: 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), ...(prefill || {}) };
  const v = f => esc(t[f] || '');

  // תא קומפקטי: תווית זעירה למעלה, שדה מתחת.
  const cell = (f, label, icon, ph = '', type = 'text', cls = '') => `
    <label class="cell ${cls}">
      <span class="cell-label">${ic(icon, 12)} ${label}</span>
      <input type="${type}" id="ts-${f}" value="${v(f)}" placeholder="${esc(ph)}">
    </label>`;
  const area = (f, label, icon, ph = '', rows = 2, cls = '') => `
    <label class="cell full ${cls}">
      <span class="cell-label">${ic(icon, 12)} ${label}</span>
      <textarea id="ts-${f}" rows="${rows}" placeholder="${esc(ph)}">${v(f)}</textarea>
    </label>`;
  const urlCell = (f, label, icon) => `
    <label class="cell full">
      <span class="cell-label">${ic(icon, 12)} ${label}</span>
      <div class="url-row">
        <input type="url" id="ts-${f}" value="${v(f)}" placeholder="https://..." dir="ltr">
        <button type="button" class="icon-btn" data-copyfield="ts-${f}" title="העתקה">${ic('copy', 15)}</button>
      </div>
    </label>`;
  const divider = (icon, label) => `<div class="sheet-divider"><span>${ic(icon, 14)} ${label}</span></div>`;

  $('#task-sheet').innerHTML = `
    <div class="sheet-handle"></div>
    <div class="sheet-topbar">
      <button class="corner-btn" id="ts-cancel" title="סגירה">${ic('x', 18)}</button>
      <h3>${id != null ? 'עריכת הדרכה' : 'הדרכה חדשה'}</h3>
      <div class="corner-group">
        <button class="corner-btn" id="ts-copyall" title="העתקת כל הפרטים — להדבקה בשיחה עם הבינה">${ic('copy', 17)}</button>
      </div>
    </div>
    <div id="ts-draft-slot"></div>

    <div class="t-form">

      <!-- פס עליון: הנושא + פרטי המפגש -->
      <div class="t-top">
        ${area('topic', 'נושא', 'sparkles', 'על מה ההדרכה?', 1, 't-topic')}
        <div class="t-essentials">
          <div class="cell seg-cell">
            <span class="cell-label">${ic('monitor', 12)} מקוון / פיזי</span>
            <div class="seg">${Object.entries(TMODE).map(([k, v]) => `
              <button type="button" class="seg-btn c-${v.color} ${t.mode === k ? 'on' : ''}" data-tmode="${k}">${ic(v.icon, 13)}${v.label}</button>`).join('')}
            </div>
          </div>
          ${cell('date', 'תאריך', 'calendar', '', 'date', 'cell-date')}
          ${cell('time_from', 'משעה', 'clock', '', 'time')}
          ${cell('time_to', 'עד שעה', 'clock', '', 'time')}
          ${cell('place', 'מקום / פלטפורמה', 'mapPin', '', 'text', 'cell-place')}
        </div>
        <div id="ts-daylabel" class="day-hint"></div>
        <a id="ts-gcal" class="btn btn-ghost gcal-btn hidden" target="_blank" rel="noopener">${ic('calendar', 15)} הוספה ליומן גוגל</a>
      </div>

      <!-- מרכז: תוכן | צד: מאפיינים -->
      <div class="t-cols">
        <div class="t-main">
          ${divider('sparkles', 'התוכן')}
          ${area('audience', 'מאפייני הקהל וידע קודם', 'smile', 'מי הם? מה כבר יודעים? מה כבר עברו?')}
          ${area('ideas', 'רעיונות למפגש', 'sparkles', 'רעיונות, זוויות, פעילויות...')}
          ${area('tools', 'כלים שיילמדו', 'zap', 'אילו כלים להראות?')}
          ${area('message', 'מסר מרכזי מבוקש', 'heart', 'עם איזו תחושה/תובנה יוצאים?')}
          ${area('structure', 'מבנה מבוקש', 'listTodo', 'פתיחה, התנסות, סיכום...')}
          ${area('equipment', 'ציוד נדרש למורים', 'laptop', 'מחשבים? ניידים? אינטרנט?')}
        </div>

        <div class="t-side">
          ${divider('graduationCap', 'השתלמות')}
          <div class="course-pick">
            <div class="course-pick-row">
              <select id="ts-course">
                <option value="">— הדרכה עצמאית —</option>
                ${coursesList().map(c => `<option value="${c.id}" ${t.course_id == c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
              </select>
              <button type="button" class="pill-toggle small" id="ts-course-add" title="השתלמות שלא עברה דרך המערכת">${ic('plus', 13)} חדשה</button>
            </div>
            <div class="course-new hidden" id="ts-course-new">
              <input type="text" id="ts-cn-name" placeholder="שם ההשתלמות, למשל: השתלמות לרכזים מתחילים">
              <input type="text" id="ts-cn-num" inputmode="numeric" placeholder="מס' השתלמות">
              <button type="button" class="btn btn-primary" id="ts-cn-ok">הוספה</button>
              <button type="button" class="btn btn-ghost" id="ts-cn-cancel">ביטול</button>
            </div>
            <label class="cell course-num hidden" id="ts-course-num-wrap">
              <span class="cell-label">${ic('star', 12)} מס' השתלמות</span>
              <input type="text" id="ts-course-num" inputmode="numeric" placeholder="נקבע אחרי האישור">
            </label>
            <div class="course-links hidden" id="ts-course-links">
              <label class="cell"><span class="cell-label">${ic('messageCircle', 12)} קבוצת וואטסאפ</span>
                <div class="url-row">
                  <input type="url" id="ts-course-wa" dir="ltr" placeholder="https://chat.whatsapp.com/...">
                  <button type="button" class="icon-btn" data-copyfield="ts-course-wa" title="העתקה">${ic('copy', 15)}</button>
                </div></label>
              <label class="cell"><span class="cell-label">${ic('users', 12)} קבוצה בחומר פתוח</span>
                <div class="url-row">
                  <input type="url" id="ts-course-grp" dir="ltr" placeholder="https://openstuff.co.il/groups/...">
                  <button type="button" class="icon-btn" data-copyfield="ts-course-grp" title="העתקה">${ic('copy', 15)}</button>
                </div></label>
            </div>
            <div class="course-pick-btns" id="ts-course-btns"></div>
          </div>

          ${divider('smile', 'הקהל')}
          <div class="tgrid c2">
            ${cell('people_count', 'כמה אנשים', 'user')}
            ${cell('style', 'סגנון', 'zap', 'סדנאי / השראה...')}
          </div>

          ${divider('user', 'איש קשר')}
          <div class="tgrid c2">
            ${cell('contact_name', 'שם', 'user')}
            ${cell('contact_role', 'תפקיד', 'star')}
            ${cell('contact_phone', 'טלפון', 'phone', '', 'tel')}
            ${cell('contact_email', 'מייל', 'mail', '', 'email')}
          </div>

          ${divider('banknote', 'תשלום')}
          <div class="tgrid c2">
            ${cell('pay_amount', 'סכום', 'banknote')}
            ${cell('pay_process', 'תהליך', 'listTodo', 'חשבונית / הצעת מחיר')}
          </div>
          <div class="pill-row">
            <button type="button" class="pill-toggle ${t.pay_received == 1 ? 'on' : ''}" data-ttoggle="pay_received">${ic('banknote', 13)} התשלום התקבל</button>
          </div>

          ${divider('monitor', 'קישורים')}
          ${urlCell('slides_url', 'מצגת', 'monitor')}
          ${urlCell('recording_url', 'הקלטה', 'mic')}

          ${divider('check', 'פעולות משלימות')}
          <div id="ts-fu-list" class="fu-edit-list"></div>
          <div class="fu-add">
            <input type="text" id="ts-fu-new" placeholder="להוסיף פעולה... (Enter)">
            <button type="button" class="icon-btn" id="ts-fu-add" title="הוספה">${ic('plus', 16)}</button>
          </div>
        </div>
      </div>

      <!-- פס תחתון: הערות -->
      <div class="t-bottom">
        ${area('notes', 'הערות', 'pencil', '', 2)}
      </div>
    </div>

    ${id != null ? `
    <div class="danger-zone">
      <button type="button" class="btn-quiet-danger" id="ts-delete" title="מחיקת ההדרכה (נדרשת לחיצה שנייה לאישור)">${ic('trash', 14)} מחיקת ההדרכה</button>
    </div>` : ''}
    <div class="sheet-actions">
      <button class="btn btn-primary" id="ts-save" style="flex:1">${id != null ? 'שמירה' : 'הוספה'}</button>
    </div>`;
  $('#task-sheet').classList.add('wide');

  $('#task-sheet').classList.remove('hidden');
  $('#sheet-backdrop').classList.remove('hidden');

  const dayHint = () => {
    const dv = $('#ts-date').value;
    $('#ts-daylabel').textContent = dv ? 'יום ' + DAY_NAMES[new Date(dv + 'T12:00:00').getDay()] : '';
    const gc = $('#ts-gcal');
    const url = dv ? gcalUrl({
      date: dv, time_from: $('#ts-time_from').value, time_to: $('#ts-time_to').value,
      topic: $('#ts-topic').value, place: $('#ts-place').value, mode: t.mode,
      contact_name: $('#ts-contact_name').value, contact_phone: $('#ts-contact_phone').value,
      people_count: $('#ts-people_count').value, message: $('#ts-message').value,
      slides_url: $('#ts-slides_url').value, recording_url: $('#ts-recording_url').value,
    }) : null;
    gc.classList.toggle('hidden', !url);
    if (url) gc.href = url;
  };
  dayHint();
  ['ts-date', 'ts-time_from', 'ts-time_to', 'ts-topic', 'ts-place'].forEach(id => {
    const el = $('#' + id); if (el) el.addEventListener('input', dayHint);
  });

  // טקסטאריות שגדלות לבד לפי התוכן — שהכל יוצג בלי גלילה פנימית
  const grow = el => { el.style.height = 'auto'; el.style.height = Math.min(el.scrollHeight + 2, 640) + 'px'; };
  $$('#task-sheet textarea').forEach(el => { grow(el); el.addEventListener('input', () => grow(el)); });

  $$('#task-sheet [data-copyfield]').forEach(b => b.onclick = e => {
    e.preventDefault();
    const val = $('#' + b.dataset.copyfield).value.trim();
    if (val) copyText(val);
  });

  $$('#task-sheet [data-tmode]').forEach(b => b.onclick = () => {
    t.mode = t.mode === b.dataset.tmode ? '' : b.dataset.tmode;
    $$('#task-sheet [data-tmode]').forEach(x => x.classList.toggle('on', x.dataset.tmode === t.mode));
  });

  // סימוני on/off (תשלום התקבל) — נשמרים על t
  $$('#task-sheet [data-ttoggle]').forEach(b => b.onclick = () => {
    const f = b.dataset.ttoggle;
    t[f] = t[f] == 1 ? 0 : 1;
    b.classList.toggle('on', t[f] == 1);
  });

  // רשימת הפעולות המשלימות — ניתנת לעריכה, הסרה והוספה לכל הדרכה בנפרד
  let fu = fuList(t);
  const renderFu = () => {
    $('#ts-fu-list').innerHTML = fu.length ? fu.map((f, i) => `
      <div class="fu-edit-row">
        <button type="button" class="item-check ${f.done == 1 ? 'checked' : ''}" data-fudone="${i}" title="בוצע">${ic('check', 11)}</button>
        ${ic(fuIcon(f.label), 15)}
        <input type="text" class="fu-label-input" data-fulabel="${i}" value="${esc(f.label)}">
        <button type="button" class="item-del" data-furemove="${i}" title="להסיר">${ic('x', 15)}</button>
      </div>`).join('') : '<div class="fu-empty">אין פעולות משלימות להדרכה הזו</div>';

    $$('#ts-fu-list [data-fudone]').forEach(b => b.onclick = () => {
      const i = +b.dataset.fudone;
      fu[i].done = fu[i].done == 1 ? 0 : 1;
      renderFu();
    });
    $$('#ts-fu-list [data-furemove]').forEach(b => b.onclick = () => {
      fu.splice(+b.dataset.furemove, 1);
      renderFu();
    });
    $$('#ts-fu-list [data-fulabel]').forEach(inp => inp.oninput = () => {
      fu[+inp.dataset.fulabel].label = inp.value;
    });
  };
  renderFu();

  const addFu = () => {
    const v = $('#ts-fu-new').value.trim();
    if (!v) return;
    fu.push({ label: v, done: 0 });
    $('#ts-fu-new').value = '';
    renderFu();
    $('#ts-fu-new').focus();
  };
  $('#ts-fu-add').onclick = addFu;
  $('#ts-fu-new').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); addFu(); } };

  // שיוך להשתלמות: הכפתורים תמיד מתייחסים למה שנבחר כרגע, גם לפני שמירה.
  // חייב להיות מוגדר לפני הטיוטה — היא קוראת ל-collectTraining מיד.
  const courseSel = $('#ts-course');
  let numLoadedFor = null;
  const renderCourseBtns = () => {
    const box = $('#ts-course-btns'); if (!box || !courseSel) return;
    const c = courseById(courseSel.value);
    const chips = c ? courseSessions(c).filter(x => sessionIsMine(x) && x.mode !== 'async').sort((a, b) => (+a.n || 0) - (+b.n || 0))
      .map(x => `<button type="button" class="pill-toggle xs" data-chip-sess="${esc(x.n)}" title="${esc(String(x.topic || '').split(' • ')[0])}">מפגש ${esc(x.n)}${x.date ? ' · ' + shortDate(x.date) : ''}</button>`).join('') : '';
    box.innerHTML = c ? courseButtons(c, { date: $('#ts-date').value }) + (chips ? `<div class="ts-chips">${chips}</div>` : '') : '';
    $$('#ts-course-btns [data-chip-sess]').forEach(b => b.onclick = e => { e.preventDefault(); const cid = c.id; closeSheet(); openSessionSheet(cid, b.dataset.chipSess); });
    // המספר שייך להשתלמות עצמה (משותף לכל ההדרכות שלה), לכן נטען ממנה ונשמר אליה
    $('#ts-course-num-wrap').classList.toggle('hidden', !c);
    $('#ts-course-links').classList.toggle('hidden', !c);
    if (c && numLoadedFor !== c.id) {
      $('#ts-course-num').value = c.number || '';
      $('#ts-course-wa').value = c.whatsapp_url || '';
      $('#ts-course-grp').value = c.group_url || '';
      numLoadedFor = c.id;
    }
    $$('#ts-course-btns [data-course-open]').forEach(b => b.onclick = e => {
      e.preventDefault();
      openCourse(+b.dataset.course, b.dataset.courseOpen, { focusDate: $('#ts-date').value });
    });
  };
  if (courseSel) { courseSel.onchange = () => { renderCourseBtns(); touchSheet(); }; renderCourseBtns(); }

  // הוספה מהירה של השתלמות שלא עברה דרך המערכת: שם + מספר, ונבחרת מיד
  const newBox = $('#ts-course-new');
  const toggleNew = show => {
    newBox.classList.toggle('hidden', !show);
    if (show) $('#ts-cn-name').focus();
  };
  $('#ts-course-add').onclick = () => toggleNew(newBox.classList.contains('hidden'));
  $('#ts-cn-cancel').onclick = () => { toggleNew(false); $('#ts-cn-name').value = ''; $('#ts-cn-num').value = ''; };
  $('#ts-cn-ok').onclick = async () => {
    const name = $('#ts-cn-name').value.trim(), number = $('#ts-cn-num').value.trim();
    if (!name) { $('#ts-cn-name').focus(); toast('צריך שם להשתלמות'); return; }
    const c = await saveCourse({ client_id: 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, number });
    if (!c) return;                                   // אין רשת / שגיאה: נשארים, מה שהוקלד לא אבד
    courseSel.insertAdjacentHTML('beforeend', `<option value="${c.id}">${esc(c.name)}</option>`);
    courseSel.value = c.id; numLoadedFor = null;
    renderCourseBtns(); toggleNew(false);
    $('#ts-cn-name').value = ''; $('#ts-cn-num').value = '';
    touchSheet();
    toast('ההשתלמות נוספה ושויכה להדרכה');
  };

  /* ---- טיוטה מקומית ---- */
  const TS_TEXT = ['topic','place','date','time_from','time_to','contact_name','contact_role','contact_phone',
    'contact_email','pay_amount','pay_process','people_count','style','audience','ideas','tools','message',
    'structure','equipment','slides_url','recording_url','notes'];
  const collectTraining = () => {
    const o = {};
    TS_TEXT.forEach(f => { const el = $('#ts-' + f); if (el) o[f] = el.value.trim(); });
    o.mode = t.mode || '';
    o.pay_received = t.pay_received == 1 ? 1 : 0;
    o.followups = fuEncode(fu);
    // בלי הרשימה (אין השתלמויות עדיין) לא נוגעים בשיוך הקיים
    o.course_id = courseSel ? (courseSel.value ? +courseSel.value : null) : (t.course_id || null);
    // נכלל בטיוטה כדי שלא יאבד, ומוסר לפני השליחה (שייך להשתלמות, לא להדרכה)
    const num = $('#ts-course-num');
    if (num && o.course_id) {
      o.course_number = num.value.trim();
      o.course_wa = $('#ts-course-wa').value.trim();
      o.course_grp = $('#ts-course-grp').value.trim();
    }
    return o;
  };
  const applyTraining = d => {
    TS_TEXT.forEach(f => { const el = $('#ts-' + f); if (el && d[f] !== undefined) el.value = d[f]; });
    if (d.mode !== undefined) {
      t.mode = d.mode;
      $$('#task-sheet [data-tmode]').forEach(x => x.classList.toggle('on', x.dataset.tmode === t.mode));
    }
    if (d.pay_received !== undefined) {
      t.pay_received = d.pay_received;
      const pb = $('#task-sheet [data-ttoggle="pay_received"]');
      if (pb) pb.classList.toggle('on', t.pay_received == 1);
    }
    if (d.followups !== undefined) {
      try { const l = JSON.parse(d.followups); if (Array.isArray(l)) { fu = l; renderFu(); } } catch (e) {}
    }
    if (d.course_id !== undefined && courseSel) { courseSel.value = d.course_id || ''; renderCourseBtns(); }
    if (d.course_number !== undefined && $('#ts-course-num')) $('#ts-course-num').value = d.course_number;
    if (d.course_wa !== undefined && $('#ts-course-wa')) $('#ts-course-wa').value = d.course_wa;
    if (d.course_grp !== undefined && $('#ts-course-grp')) $('#ts-course-grp').value = d.course_grp;
    dayHint();
    $$('#task-sheet textarea').forEach(el => grow(el));
  };

  const draftId = id != null ? id : 'new';
  const existing = loadFormDraft('training', draftId);
  armSheetDraft('training', draftId, collectTraining);
  if (existing && JSON.stringify(existing.data) !== SHEET_CTX.base) {
    applyTraining(existing.data);
    $('#ts-draft-slot').innerHTML = draftBanner(existing.at);
    $('#draft-drop').onclick = () => {
      clearFormDraft('training', draftId);
      closeSheet({ discard: true });
      openTrainingSheet(id);
      toast('הטיוטה נמחקה — חזרנו למה שנשמר');
    };
  }

  // העתקה חכמה: לוקחת את מה שעל המסך ברגע זה (גם אם עוד לא נשמר)
  $('#ts-copyall').onclick = () =>
    copySmart(trainingToText({ ...t, ...collectTraining() }, fu), 'פרטי ההדרכה');

  $('#ts-cancel').onclick = () => closeSheet();
  $('#sheet-backdrop').onclick = backdropClose;
  $('#ts-save').onclick = async () => {
    const payload = { ...trainingRef(t), client_id: t.client_id || ('c' + Date.now().toString(36)), ...collectTraining() };
    // המספר והקישורים שייכים להשתלמות, לא להדרכה: מוסרים מה-payload ונשמרים עליה
    const onCourse = { number: payload.course_number, whatsapp_url: payload.course_wa, group_url: payload.course_grp };
    delete payload.course_number; delete payload.course_wa; delete payload.course_grp;
    clearFormDraft('training', draftId);
    closeSheet({ discard: true });
    await saveTraining(payload);
    // נשמר רק מה שהשתנה; נכשל (אין רשת)? saveCourse מודיע ולא שותק
    const c = courseById(payload.course_id);
    if (c) {
      const changes = {};
      Object.entries(onCourse).forEach(([k, v]) => { if (v !== undefined && v !== (c[k] || '')) changes[k] = v; });
      if (Object.keys(changes).length && await saveCourse({ id: c.id, ...changes })) render();
    }
  };

  const del = $('#ts-delete');
  if (del) armDelete(del, async () => {
    clearFormDraft('training', draftId);
    closeSheet({ discard: true });
    if (isTempTraining(t)) {
      DATA.trainings = DATA.trainings.filter(x => x.id != t.id);
      setPendingQueue(pendingQueue().filter(op => op.body?.client_id !== t.client_id));
      saveCache(); render();
      toast('נמחקה');
      return;
    }
    try {
      await api('training_delete', { id: t.id });
      DATA.trainings = DATA.trainings.filter(x => x.id != t.id);
      toast('נמחקה (אפשר לשחזר מההיסטוריה)');
    } catch (e) {
      if (e.isNetwork) {
        queuePush('training_delete', { id: t.id });
        DATA.trainings = DATA.trainings.filter(x => x.id != t.id);
        toast('תימחק כשתחזור הרשת');
      } else toast('אופס — ' + e.message);
    }
    saveCache(); render();
  });
}

/* ============ מסך אישור קליטה ============ */
/* משימות שנקלטו אוטומטית (למשל מייצוא ווטסאפ) נכנסות כ-status='draft' ולא
   מופיעות באף תצוגה רגילה, עד שמאשרים אותן כאן. אישור = הפיכה ל-inbox. */

function renderReview() {
  const drafts = draftTasks();
  if (!drafts.length) {
    return `<div class="empty-state">${ic('smile', 44)}<p>אין כלום שממתין לאישור</p>
      <p class="sub">כל מה שנקלט אוטומטית יופיע כאן קודם, ורק מה שתאשרי ייכנס לרשימה</p></div>`;
  }

  // קיבוץ לפי פרויקט, כדי לאשר נושא שלם בבת אחת
  const byProject = {};
  for (const t of drafts) {
    const key = t.project_id || 0;
    (byProject[key] = byProject[key] || []).push(t);
  }
  const projName = id => (DATA.projects.find(p => p.id == id) || {}).name || 'בלי פרויקט';
  const projColor = id => (DATA.projects.find(p => p.id == id) || {}).color || '#C3C0D2';

  return `
  <div class="review-hero">
    <div>
      <h2>${ic('inbox', 20)} ממתין לאישור</h2>
      <p>נקלטו ${drafts.length} משימות. אשרי מה שרלוונטי — השאר יימחק.</p>
    </div>
    <div class="review-hero-actions">
      <button class="btn btn-primary" id="rev-approve-all">${ic('check', 16)} לאשר הכל</button>
      <button class="btn btn-danger" id="rev-reject-all">${ic('trash', 16)} לדחות הכל</button>
    </div>
  </div>

  ${Object.entries(byProject).map(([pid, list]) => `
    <div class="review-group">
      <div class="review-group-head">
        <span class="project-dot" style="background:${projColor(pid)}"></span>
        <span class="rg-name">${esc(projName(pid))}</span>
        <span class="count">${list.length}</span>
        <button class="btn btn-ghost rg-btn" data-approve-group="${pid}">${ic('check', 14)} לאשר את הקבוצה</button>
      </div>
      <div class="task-list">
        ${list.map(t => `
          <div class="task-card review-card" data-draft="${t.id}">
            <button class="rev-yes" data-approve="${t.id}" title="לאשר">${ic('check', 16)}</button>
            <div class="task-body" data-edit="${t.id}">
              <div class="task-title">${esc(t.title)}</div>
              ${taskTags(t, { withProject: false }) ? `<div class="task-tags">${taskTags(t, { withProject: false })}</div>` : ''}
            </div>
            <button class="rev-no" data-reject="${t.id}" title="לא רלוונטי">${ic('x', 16)}</button>
          </div>`).join('')}
      </div>
    </div>`).join('')}`;
}

async function approveDrafts(ids, silent = false) {
  if (!ids.length) return;
  ids.forEach(id => {
    const t = DATA.tasks.find(x => x.id == id);
    if (t) t.status = 'inbox';
  });
  saveCache();
  render();
  const ops = ids.map(id => ({ action: 'task_update', id, status: 'inbox' }));
  try {
    await api('ops', { ops });
    if (!silent) toast(ids.length === 1 ? 'אושרה ונכנסה לרשימה' : `${ids.length} משימות נכנסו לרשימה`);
  } catch (e) {
    if (e.isNetwork) { queuePush('ops', { ops }); toast('נשמר במכשיר — יסונכרן כשתחזור הרשת'); }
    else { toast('אופס — ' + e.message); await reload(); }
  }
}

async function rejectDrafts(ids) {
  if (!ids.length) return;
  DATA.tasks = DATA.tasks.filter(x => !ids.includes(+x.id));
  saveCache();
  render();
  const ops = ids.map(id => ({ action: 'task_delete', id }));
  try {
    await api('ops', { ops });
    toast(ids.length === 1 ? 'נדחתה' : `${ids.length} נדחו`);
  } catch (e) {
    if (e.isNetwork) { queuePush('ops', { ops }); toast('נשמר במכשיר — יסונכרן כשתחזור הרשת'); }
    else { toast('אופס — ' + e.message); await reload(); }
  }
}

function bindReview() {
  $$('[data-approve]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    const card = b.closest('.review-card');
    if (card) { confetti(30, b); card.classList.add('completing'); }
    setTimeout(() => approveDrafts([+b.dataset.approve]), 260);
  });
  $$('[data-reject]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    rejectDrafts([+b.dataset.reject]);
  });
  $$('[data-approve-group]').forEach(b => b.onclick = () => {
    const pid = b.dataset.approveGroup;
    const ids = draftTasks().filter(t => String(t.project_id || 0) === pid).map(t => t.id);
    approveDrafts(ids);
  });
  const all = $('#rev-approve-all');
  if (all) all.onclick = () => {
    const ids = draftTasks().map(t => t.id);
    confetti(140);
    approveDrafts(ids);
  };
  const none = $('#rev-reject-all');
  if (none) none.onclick = () => {
    const ids = draftTasks().map(t => t.id);
    openModal(`
      <h3>${ic('trash', 20)} לדחות הכל?</h3>
      <p style="color:var(--ink-soft)">${ids.length} משימות שממתינות לאישור יימחקו. אפשר לשחזר מההיסטוריה.</p>
      <div class="sheet-actions">
        <button class="btn btn-ghost" id="rr-cancel" style="flex:1">ביטול</button>
        <button class="btn btn-danger" id="rr-go">כן, לדחות הכל</button>
      </div>`);
    $('#rr-cancel').onclick = closeModal;
    $('#rr-go').onclick = () => { closeModal(); rejectDrafts(ids); };
  };
}

/* ============ רעיונות לאפליקציות ============ */
/* כל אפליקציה מחזיקה רשימה שטוחה ומסודרת אחת. פריט מסוג heading משמש ככותרת
   קטנה בתוך הרשימה — כך גרירה אחת מסדרת גם כותרות וגם תוכן, בלי עץ מקונן. */

const ITEM_KINDS = {
  idea:    { label: 'רעיון',  icon: 'sparkles',      color: 'lilac' },
  feature: { label: 'פיצ׳ר',  icon: 'zap',           color: 'sky' },
  prompt:  { label: 'פרומפט', icon: 'messageSquare', color: 'peach' },
  heading: { label: 'כותרת',  icon: 'heading',       color: 'gray' },
};
const KIND_CYCLE = ['idea', 'feature', 'prompt', 'heading'];
let ADD_KIND = 'idea';

function appsList() { return DATA.apps || []; }
function itemsOf(appId) {
  return (DATA.app_items || [])
    .filter(i => i.app_id == appId)
    .sort((a, b) => (a.sort_order - b.sort_order) || (a.id - b.id));
}

function itemRow(it) {
  const k = ITEM_KINDS[it.kind] || ITEM_KINDS.idea;
  const kindBtn = `<button class="item-kind t-${k.color}" data-cycle-kind="${it.id}" title="${k.label} — לחיצה מחליפה סוג">${ic(k.icon, 12)}</button>`;
  const grip = `<button class="item-grip" data-handle title="גרירה לסידור">${ic('grip', 15)}</button>`;
  const del = `<button class="item-del" data-del-item="${it.id}" title="מחיקה">${ic('x', 14)}</button>`;

  if (it.kind === 'heading') {
    return `
    <div class="item-row is-heading" data-row="${it.id}">
      ${grip}
      <textarea class="item-title heading-title" data-field="title" data-id="${it.id}" rows="1" placeholder="כותרת קטנה">${esc(it.title)}</textarea>
      ${kindBtn}${del}
    </div>`;
  }
  return `
  <div class="item-row ${it.done == 1 ? 'is-done' : ''}" data-row="${it.id}">
    ${grip}
    <button class="item-check ${it.done == 1 ? 'checked' : ''}" data-toggle-item="${it.id}" title="בוצע">${ic('check', 13)}</button>
    <div class="item-main">
      <textarea class="item-title" data-field="title" data-id="${it.id}" rows="1" placeholder="${it.kind === 'prompt' ? 'שם הפרומפט...' : 'מה הרעיון?'}">${esc(it.title)}</textarea>
      ${(it.kind === 'prompt' || (it.body || '').trim()) ? `
        <div class="body-box${it.kind === 'prompt' ? ' is-prompt' : ''}${!(it.body || '').trim() ? ' is-empty' : ''}${EXPANDED_PROMPTS.has(it.id) ? ' expanded' : ''}">
          <textarea class="item-body" data-field="body" data-id="${it.id}" rows="2" placeholder="${it.kind === 'prompt' ? 'הפרומפט עצמו — יישמר כאן לשימוש חוזר' : ''}">${esc(it.body)}</textarea>
          <div class="body-btns">
            ${it.kind === 'prompt' ? `<button class="icon-btn body-btn" data-copy-item="${it.id}" title="העתקת הפרומפט">${ic('copy', 15)}</button>` : ''}
            <button class="icon-btn body-btn" data-expand="${it.id}" title="${EXPANDED_PROMPTS.has(it.id) ? 'לכווץ' : 'לפתוח הכל'}">${ic('chevronDown', 15)}</button>
          </div>
        </div>` : ''}
    </div>
    ${kindBtn}${del}
  </div>`;
}

function appCard(app) {
  const items = itemsOf(app.id);
  const open = items.filter(i => i.done != 1);
  const done = items.filter(i => i.done == 1);
  const isOpen = OPEN_APPS.has(app.id);
  const showDone = SHOW_DONE_ITEMS.has(app.id);
  const ideasCount = open.filter(i => i.kind !== 'heading').length;

  return `
  <div class="card app-card ${isOpen ? 'open' : ''}">
    <div class="app-head" data-toggle-app="${app.id}">
      <span class="project-dot" style="background:${app.color || '#9B8CFF'}"></span>
      <div style="flex:1;min-width:0">
        <div class="project-name">${esc(app.name)}</div>
        <div class="project-meta">${ideasCount ? `${ideasCount} פתוחים` : 'ריק בינתיים'}${done.length ? ` · ${done.length} בוצעו` : ''}</div>
      </div>
      <button class="icon-btn app-edit" data-edit-app="${app.id}" title="עריכה">${ic('pencil', 16)}</button>
      <span class="project-chevron">${ic('chevronDown', 20)}</span>
    </div>
    ${isOpen ? `
      ${app.notes ? `<div class="app-notes">${esc(app.notes)}</div>` : ''}
      <div class="item-list" data-list="${app.id}">
        ${open.map(itemRow).join('')}
      </div>
      ${!open.length ? '<div class="empty-state" style="padding:14px"><p class="sub">אפשר להתחיל לכתוב למטה</p></div>' : ''}
      <div class="item-add">
        <div class="add-kinds">
          ${Object.entries(ITEM_KINDS).map(([k, v]) =>
            `<button class="add-kind ${k === ADD_KIND ? 'on' : ''}" data-add-kind="${k}" title="${v.label}">${ic(v.icon, 14)}</button>`).join('')}
        </div>
        <input type="text" data-add-input="${app.id}" placeholder="להוסיף ולהקיש Enter...">
      </div>
      ${done.length ? `
        <button class="done-toggle" data-toggle-done="${app.id}">
          ${ic('chevronDown', 15)} בוצעו <span class="count">${done.length}</span>
        </button>
        ${showDone ? `<div class="item-list done-list" data-list="${app.id}">${done.map(itemRow).join('')}</div>` : ''}
      ` : ''}
    ` : ''}
  </div>`;
}

function renderIdeasSearch(q) {
  const needle = q.toLowerCase();
  const appName = id => (appsList().find(a => a.id == id) || {}).name || '';
  const hits = (DATA.app_items || []).filter(i =>
    (i.title || '').toLowerCase().includes(needle) || (i.body || '').toLowerCase().includes(needle));
  if (!hits.length) {
    return `<div class="empty-state">${ic('search', 44)}<p>אין תוצאות ל"${esc(q)}"</p></div>`;
  }
  return `
    <div class="section-title">${ic('search', 18)} תוצאות <span class="count">${hits.length}</span></div>
    <div class="task-list">
      ${hits.map(it => {
        const k = ITEM_KINDS[it.kind] || ITEM_KINDS.idea;
        return `
        <div class="card search-hit" data-goto-app="${it.app_id}">
          <div class="hit-top">
            <span class="tag t-${k.color}">${ic(k.icon, 11)}${k.label}</span>
            <span class="tag t-gray">${ic('lightbulb', 11)}${esc(appName(it.app_id))}</span>
            ${it.done == 1 ? `<span class="tag t-teal">${ic('check', 11)}בוצע</span>` : ''}
          </div>
          <div class="hit-title">${esc(it.title || '(בלי כותרת)')}</div>
          ${it.body ? `<div class="hit-body">${esc(it.body)}</div>` : ''}
          ${it.kind === 'prompt' && it.body ? `<button class="btn btn-ghost hit-copy" data-copy-item="${it.id}">${ic('copy', 14)} העתקה</button>` : ''}
        </div>`;
      }).join('')}
    </div>`;
}

function renderIdeas() {
  const live = appsList().filter(a => !['archived', 'done'].includes(a.status));
  const finished = appsList().filter(a => a.status === 'done');
  const top = `
    <div class="ideas-top">
      <div class="ideas-search">
        ${ic('search', 16)}
        <input type="text" id="ideas-search" placeholder="חיפוש ברעיונות ובפרומפטים..." value="${esc(IDEAS_SEARCH)}">
        ${IDEAS_SEARCH ? `<button class="icon-btn" id="ideas-search-clear" title="ניקוי">${ic('x', 15)}</button>` : ''}
      </div>
      <button class="btn btn-ghost" id="btn-new-app">${ic('plus', 16)} אפליקציה</button>
    </div>`;

  if (IDEAS_SEARCH.trim()) return top + renderIdeasSearch(IDEAS_SEARCH.trim());

  const incubating = DATA.projects.filter(p => p.status === 'idea');
  const ideaProjectsHtml = incubating.length ? `
    <div class="section-title" style="margin-top:0">${ic('lightbulb', 18)} פרויקטים במצב רעיון <span class="count">${incubating.length}</span></div>
    <p class="ideas-hint">המשימות כאן לא עולות ל״עכשיו״ ול״הכל״ — רק כשפותחים את הפרויקט.</p>
    <div class="projects-grid" style="margin-bottom:22px">${incubating.map(projectCard).join('')}</div>
  ` : '';

  return top + ideaProjectsHtml + (live.length
    ? `<div class="apps-grid">${live.map(appCard).join('')}</div>`
    : (incubating.length ? '' : `<div class="empty-state">${ic('lightbulb', 44)}<p>עוד אין רעיונות לאפליקציות</p><p class="sub">כל אפליקציה מקבלת מקום משלה לרעיונות, פיצ'רים ופרומפטים</p></div>`))
  + (finished.length ? `
    <button class="done-toggle" id="toggle-done-apps" style="margin:22px 4px 10px">
      ${ic('chevronDown', 15)} אפליקציות שהושלמו <span class="count">${finished.length}</span>
    </button>
    ${SHOW_DONE_APPS ? `<div class="apps-grid done-apps">${finished.map(appCard).join('')}</div>` : ''}
  ` : '');
}

/* ---------- פעולות על רעיונות ---------- */

async function apiQueued(action, payload, okMsg) {
  try {
    const res = await api(action, payload);
    if (okMsg) toast(okMsg);
    return res;
  } catch (e) {
    if (e.isNetwork) { OFFLINE = true; queuePush(action, payload); toast('נשמר במכשיר — יסונכרן כשתחזור הרשת'); }
    else toast('אופס — ' + e.message);
    return null;
  }
}

async function saveItemField(id, field, value) {
  const it = (DATA.app_items || []).find(x => x.id == id);
  if (!it || (it[field] || '') === value) return;
  it[field] = value;
  saveCache();
  await apiQueued('item_upsert', { id, [field]: value });
}

async function toggleItemDone(id) {
  const it = (DATA.app_items || []).find(x => x.id == id);
  if (!it) return;
  it.done = it.done == 1 ? 0 : 1;
  // חותמים זמן מקומית כדי שהפריט ייכנס לנצחונות מיד, גם לפני שהשרת עונה
  it.done_at = it.done == 1 ? new Date().toISOString().slice(0, 19).replace('T', ' ') : '';
  saveCache();
  render();
  await apiQueued('item_upsert', { id, done: it.done });
}

async function cycleItemKind(id) {
  const it = (DATA.app_items || []).find(x => x.id == id);
  if (!it) return;
  const next = KIND_CYCLE[(KIND_CYCLE.indexOf(it.kind) + 1) % KIND_CYCLE.length];
  it.kind = next;
  saveCache();
  render();
  await apiQueued('item_upsert', { id, kind: next });
}

async function addAppItem(appId, kind, title) {
  const res = await apiQueued('item_upsert', { app_id: +appId, kind, title });
  if (res && res.item) {
    DATA.app_items = DATA.app_items || [];
    DATA.app_items.push(res.item);
    saveCache();
    render();
    // מחזירים את הפוקוס לשורת ההוספה כדי לכתוב עוד רעיון ברצף
    const inp = $(`[data-add-input="${appId}"]`);
    if (inp) inp.focus();
  }
}

async function deleteAppItem(id) {
  DATA.app_items = (DATA.app_items || []).filter(x => x.id != id);
  saveCache();
  render();
  await apiQueued('item_delete', { id });
}

async function reorderAppItems(ids) {
  ids.forEach((id, i) => {
    const it = (DATA.app_items || []).find(x => x.id == id);
    if (it) it.sort_order = i + 1;
  });
  saveCache();
  await apiQueued('items_reorder', { ids });
}

/** גרירה לסידור מחדש — מבוססת pointer events כדי שתעבוד גם במגע בנייד. */
function enableDragSort(container, onDrop) {
  let dragEl = null;

  const onMove = e => {
    if (!dragEl) return;
    e.preventDefault();
    const under = document.elementFromPoint(e.clientX, e.clientY);
    const row = under && under.closest('[data-row]');
    if (!row || row === dragEl || row.parentElement !== container) return;
    const r = row.getBoundingClientRect();
    const after = e.clientY > r.top + r.height / 2;
    container.insertBefore(dragEl, after ? row.nextSibling : row);
  };

  const onUp = () => {
    if (!dragEl) return;
    dragEl.classList.remove('dragging');
    dragEl = null;
    document.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerup', onUp);
    document.removeEventListener('pointercancel', onUp);
    onDrop([...container.querySelectorAll('[data-row]')].map(r => +r.dataset.row));
  };

  container.querySelectorAll('[data-handle]').forEach(h => {
    h.addEventListener('pointerdown', e => {
      e.preventDefault();
      dragEl = h.closest('[data-row]');
      if (!dragEl) return;
      dragEl.classList.add('dragging');   // pointer-events:none — כדי ש-elementFromPoint יראה מה שמתחת
      document.addEventListener('pointermove', onMove, { passive: false });
      document.addEventListener('pointerup', onUp);
      document.addEventListener('pointercancel', onUp);
    });
  });
}

function bindIdeas() {
  const search = $('#ideas-search');
  if (search) {
    search.oninput = () => {
      IDEAS_SEARCH = search.value;
      const pos = search.selectionStart;
      render();
      const s2 = $('#ideas-search');
      if (s2) { s2.focus(); s2.setSelectionRange(pos, pos); }
    };
  }
  const clr = $('#ideas-search-clear');
  if (clr) clr.onclick = () => { IDEAS_SEARCH = ''; render(); };

  const na = $('#btn-new-app');
  if (na) na.onclick = () => openAppModal(null);

  $$('[data-toggle-app]').forEach(el => el.onclick = e => {
    if (e.target.closest('[data-edit-app]')) return;
    const id = +el.dataset.toggleApp;
    OPEN_APPS.has(id) ? OPEN_APPS.delete(id) : OPEN_APPS.add(id);
    render();
  });
  $$('[data-edit-app]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    openAppModal(+b.dataset.editApp);
  });
  $$('[data-toggle-done]').forEach(b => b.onclick = () => {
    const id = +b.dataset.toggleDone;
    SHOW_DONE_ITEMS.has(id) ? SHOW_DONE_ITEMS.delete(id) : SHOW_DONE_ITEMS.add(id);
    render();
  });
  const tda = $('#toggle-done-apps');
  if (tda) tda.onclick = () => { SHOW_DONE_APPS = !SHOW_DONE_APPS; render(); };

  $$('[data-toggle-item]').forEach(b => b.onclick = () => {
    const it = (DATA.app_items || []).find(x => x.id == b.dataset.toggleItem);
    if (it && it.done != 1) confetti(45, b);   // גם רעיון שהושלם הוא נצחון
    toggleItemDone(+b.dataset.toggleItem);
  });
  $$('[data-cycle-kind]').forEach(b => b.onclick = () => cycleItemKind(+b.dataset.cycleKind));
  $$('[data-del-item]').forEach(b => b.onclick = () => deleteAppItem(+b.dataset.delItem));
  $$('[data-copy-item]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    const it = (DATA.app_items || []).find(x => x.id == b.dataset.copyItem);
    if (it) copyText(it.body || it.title);
  });
  $$('[data-expand]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    const id = +b.dataset.expand;
    EXPANDED_PROMPTS.has(id) ? EXPANDED_PROMPTS.delete(id) : EXPANDED_PROMPTS.add(id);
    render();
  });
  $$('[data-goto-app]').forEach(el => el.onclick = e => {
    if (e.target.closest('[data-copy-item]')) return;
    OPEN_APPS.add(+el.dataset.gotoApp);
    IDEAS_SEARCH = '';
    render();
  });

  // עריכה חיה: כותרות וגופי פרומפט נשמרים ביציאה מהשדה, בלי רינדור מחדש (שלא לאבד פוקוס)
  // ללא ריפוד נוסף — הגבול none ו-box-sizing:border-box, כך שגובה = scrollHeight מדויק.
  // גוף (פרומפט או פירוט) מקוצר ל-3 שורות עד שפורשים אותו — אחרת שורה אחת תופסת אלפי פיקסלים.
  const PREVIEW_LINES = 3;
  const grow = el => {
    el.style.height = 'auto';
    const box = el.closest('.body-box');
    let cap = Infinity;
    if (box && !box.classList.contains('expanded')) {
      const cs = getComputedStyle(el);
      const lh = parseFloat(cs.lineHeight) || 19;
      cap = lh * PREVIEW_LINES + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    }
    el.style.height = Math.min(el.scrollHeight, cap) + 'px';
    // סימון שיש עוד תוכן מוסתר — כדי להציג דהייה בתחתית ולהראות שכדאי לפתוח
    if (box) box.classList.toggle('clipped', el.scrollHeight > cap + 1);
  };
  $$('#main .item-title, #main .item-body').forEach(el => {
    grow(el);
    el.addEventListener('input', () => {
      grow(el);
      const box = el.closest('.body-box');
      if (box && el.dataset.field === 'body') box.classList.toggle('is-empty', !el.value.trim());
    });
    el.addEventListener('blur', () => saveItemField(+el.dataset.id, el.dataset.field, el.value.trim()));
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey && el.dataset.field === 'title') { e.preventDefault(); el.blur(); }
    });
  });
  $$('#main .item-main').forEach(main => {
    main.addEventListener('pointerdown', e => {
      if (e.target.closest('textarea, button')) return;
      const title = main.querySelector('.item-title');
      if (title) title.focus();
    });
  });

  $$('[data-add-kind]').forEach(b => b.onclick = () => {
    ADD_KIND = b.dataset.addKind;
    $$('[data-add-kind]').forEach(x => x.classList.toggle('on', x.dataset.addKind === ADD_KIND));
  });
  $$('[data-add-input]').forEach(inp => inp.onkeydown = e => {
    if (e.key !== 'Enter') return;
    const title = inp.value.trim();
    if (!title) return;
    inp.value = '';
    addAppItem(inp.dataset.addInput, ADD_KIND, title);
  });

  $$('#main [data-list]').forEach(list => enableDragSort(list, reorderAppItems));
}

function openAppModal(id) {
  const a = id ? appsList().find(x => x.id == id)
               : { name: '', notes: '', color: PROJECT_COLORS[appsList().length % PROJECT_COLORS.length], status: 'active' };
  openModal(`
    <h3>${ic('lightbulb', 20)} ${id ? 'עריכת אפליקציה' : 'אפליקציה חדשה'}</h3>
    <div class="field"><input type="text" id="app-name" placeholder="שם האפליקציה" value="${esc(a.name)}"></div>
    <div class="field"><textarea id="app-notes" placeholder="במשפט — על מה האפליקציה? (לא חובה)">${esc(a.notes)}</textarea></div>
    <div class="field">
      <div class="field-label">צבע</div>
      <div class="chips">${PROJECT_COLORS.map(c => `
        <button class="chip" data-color="${c}" style="background:${c};width:38px;height:38px;padding:0;${a.color === c ? 'outline:3px solid var(--ink);outline-offset:2px' : ''}"></button>`).join('')}
      </div>
    </div>
    <div class="field">
      <div class="field-label">${ic('listTodo', 13)} מצב</div>
      <div class="chips">
        <button class="chip c-teal ${a.status === 'active' ? 'on' : ''}" data-astatus="active">${ic('zap', 14)}פעיל</button>
        <button class="chip c-lilac ${a.status === 'someday' ? 'on' : ''}" data-astatus="someday">${ic('cloudSun', 14)}מתישהו</button>
        <button class="chip c-sky ${a.status === 'done' ? 'on' : ''}" data-astatus="done">${ic('check', 14)}בוצע</button>
      </div>
    </div>
    <div class="sheet-actions">
      ${id ? `<button class="btn btn-danger" id="app-del" title="מחיקה">${ic('trash', 17)}</button>` : ''}
      <button class="btn btn-ghost" id="app-cancel">ביטול</button>
      <button class="btn btn-primary" id="app-save">${id ? 'שמירה' : 'יצירה'}</button>
    </div>`);

  let color = a.color, status = a.status || 'active';
  $$('#modal [data-astatus]').forEach(b => b.onclick = () => {
    status = b.dataset.astatus;
    $$('#modal [data-astatus]').forEach(x => x.classList.toggle('on', x.dataset.astatus === status));
  });
  $$('#modal [data-color]').forEach(b => b.onclick = () => {
    color = b.dataset.color;
    $$('#modal [data-color]').forEach(x => x.style.outline = x.dataset.color === color ? '3px solid var(--ink)' : 'none');
  });
  $('#app-cancel').onclick = closeModal;
  $('#app-save').onclick = async () => {
    const name = $('#app-name').value.trim();
    if (!name) { $('#app-name').focus(); return; }
    const payload = { name, notes: $('#app-notes').value.trim(), color, status };
    if (id) payload.id = id;
    closeModal();
    const res = await apiQueued('app_upsert', payload, id ? 'עודכן' : 'נוצרה אפליקציה חדשה!');
    if (res && res.app) {
      DATA.apps = DATA.apps || [];
      const i = DATA.apps.findIndex(x => x.id == res.app.id);
      if (i >= 0) DATA.apps[i] = res.app; else { DATA.apps.push(res.app); OPEN_APPS.add(res.app.id); }
      saveCache();
    }
    render();
  };
  const del = $('#app-del');
  if (del) del.onclick = async () => {
    closeModal();
    DATA.apps = appsList().filter(x => x.id != id);
    DATA.app_items = (DATA.app_items || []).filter(x => x.app_id != id);
    saveCache();
    render();
    await apiQueued('app_delete', { id }, 'נמחקה (אפשר לשחזר מההיסטוריה)');
  };
}

/* ---------- תצוגת נצחונות ---------- */
/* נצחון = כל דבר שסומן כבוצע: משימה, או שורה בתוך אפליקציית רעיונות. שניהם
   נמדדים באותה ספירה שבועית, כי שניהם עבודה שנעשתה. */
function winsList() {
  const out = [];
  DATA.tasks.forEach(t => {
    if (t.status !== 'done' || !t.completed_at) return;
    const p = projectOf(t);
    out.push({ source: 'task', id: t.id, title: t.title, at: t.completed_at,
               tagName: p ? p.name : '', tagColor: p ? p.color : '' });
  });
  (DATA.app_items || []).forEach(it => {
    if (it.done != 1 || !it.done_at) return;
    const a = (DATA.apps || []).find(x => x.id == it.app_id);
    out.push({ source: 'app', id: it.id, title: it.title || '(בלי כותרת)', at: it.done_at,
               tagName: a ? a.name : 'אפליקציות', tagColor: a ? a.color : '',
               kind: it.kind });
  });
  return out.sort((a, b) => String(b.at).localeCompare(String(a.at)));
}

function renderWins() {
  const done = winsList();
  const ws = weekStart();
  const monthAgo = new Date(); monthAgo.setDate(monthAgo.getDate() - 30);

  const thisWeek = done.filter(w => parseUTC(w.at) >= ws);
  const thisMonth = done.filter(w => parseUTC(w.at) >= monthAgo);
  const fromApps = thisWeek.filter(w => w.source === 'app').length;

  // קיבוץ לפי יום מקומי
  const byDay = {};
  for (const w of done.slice(0, 250)) {
    const day = localDateStr(parseUTC(w.at));
    (byDay[day] = byDay[day] || []).push(w);
  }

  const isThursday = new Date().getDay() === 4;

  return `
  <div class="wins-hero">
    <div class="big-num">${thisWeek.length}</div>
    <div class="label">נצחונות השבוע ${isThursday ? '· יום חמישי — זמן לחגוג!' : ''}</div>
    <div class="wins-stats">
      ${fromApps ? `<span class="stat-pill">${ic('lightbulb', 14)} מהאפליקציות: ${fromApps}</span>` : ''}
      <span class="stat-pill">${ic('calendar', 14)} החודש: ${thisMonth.length}</span>
      <span class="stat-pill">${ic('trophy', 14)} סה"כ: ${done.length}</span>
    </div>
    <button class="btn btn-primary celebrate-btn" id="btn-celebrate">${ic('partyPopper', 18)} לחגוג!</button>
  </div>
  ${Object.entries(byDay).map(([day, list]) => `
    <div class="day-group">
      <div class="day-head">${dayLabel(day)} <span class="day-count">${list.length}</span></div>
      ${list.map(w => {
        const d = parseUTC(w.at);
        const tag = w.tagName
          ? ` <span class="tag t-gray"${w.tagColor ? ` style="background:${w.tagColor}22;color:${w.tagColor}"` : ''}>${w.source === 'app' ? ic('lightbulb', 10) : ''}${esc(w.tagName)}</span>`
          : '';
        return `
        <div class="win-card${w.source === 'app' ? ' from-app' : ''}">
          <span class="win-check">${ic('check', 18)}</span>
          <span class="win-title">${esc(w.title)}${tag}</span>
          <span class="win-time">${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}</span>
          <button class="win-undo" data-${w.source === 'app' ? 'reopen-item' : 'reopen'}="${w.id}" title="החזרה לרשימה">${ic('rotateCcw', 15)}</button>
        </div>`;
      }).join('')}
    </div>
  `).join('')}
  ${done.length === 0 ? `<div class="empty-state">${ic('trophy', 44)}<p>הנצחונות הראשונים בדרך</p><p class="sub">כל משימה או רעיון שתסמני יופיעו כאן</p></div>` : ''}`;
}

/* ---------- חיבור אירועים ---------- */
function bindMain() {
  // השלמת משימה — במצב בחירה הכפתור רק מוסיף לבחירה, כדי לא לסמן בטעות
  $$('[data-complete]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    if (SELECT_MODE) { toggleSelected(+b.dataset.complete); return; }
    completeTask(+b.dataset.complete, b);
  });
  // גרירת קו עיפרון למחיקה (+ לחיצה-ארוכה לבחירה מרובה)
  // לחיצה על הכרטיס עצמו פותחת עריכה — אמין יותר מ-[data-edit] כשיש pointer capture
  $$('#main .task-card[data-task]').forEach(card => {
    enableStrikeDelete(card);
    card.addEventListener('click', e => {
      if (e.target.closest('button, a, select, input, textarea')) return;
      if (suppressTaskClick) { e.preventDefault(); return; }
      const id = +card.dataset.task;
      if (SELECT_MODE || e.shiftKey || e.ctrlKey || e.metaKey) {
        e.preventDefault();
        toggleSelected(id);
        return;
      }
      openTaskSheet(id);
    });
  });
  // עריכה ליסודות בלי כרטיס (יתומות וכו')
  $$('[data-edit]').forEach(el => {
    if (el.closest('.task-card[data-task]')) return;
    el.onclick = e => {
      const id = +el.dataset.edit;
      if (suppressTaskClick) { e.preventDefault(); e.stopPropagation(); return; }
      if (SELECT_MODE || e.shiftKey || e.ctrlKey || e.metaKey) {
        e.preventDefault();
        e.stopPropagation();
        toggleSelected(id);
        return;
      }
      openTaskSheet(id);
    };
  });
  // כוכב
  $$('[data-star]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    if (SELECT_MODE) { toggleSelected(+b.dataset.star); return; }
    const t = DATA.tasks.find(x => x.id == b.dataset.star);
    const turningOn = t.is_next != 1;
    buzz(turningOn ? 10 : 5);
    updateTask(t.id, { is_next: turningOn ? 1 : 0, status: turningOn ? 'next' : t.status });
  });
  // דחייה
  $$('[data-defer]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    openDeferPop(+b.dataset.defer, b);
  });
  // סינון עכשיו
  $$('[data-filter]').forEach(b => b.onclick = () => {
    const g = b.dataset.filter, v = b.dataset.val;
    NOW_FILTER[g] = NOW_FILTER[g] === v ? '' : v;
    localStorage.setItem('tasks_now_filter', JSON.stringify(NOW_FILTER));
    render();
  });
  // הוספה מהירה
  const qi = $('#quick-input');
  if (qi) {
    const add = async () => {
      const title = qi.value.trim();
      if (!title) return;
      qi.value = '';
      await createTask({ title, status: 'inbox' });
    };
    qi.onkeydown = e => { if (e.key === 'Enter') add(); };
    $('#quick-btn').onclick = add;
  }
  // הדבקת רשימה
  const pb = $('#btn-paste');
  if (pb) pb.onclick = openPasteModal;
  // משימות יתומות
  const ot = $('#toggle-orphans');
  if (ot) ot.onclick = () => { SHOW_ORPHANS = !SHOW_ORPHANS; render(); };
  $$('[data-adopt]').forEach(sel => sel.onchange = async () => {
    const pid = sel.value;
    if (!pid) return;
    const id = +sel.dataset.adopt;
    const row = sel.closest('.orphan-row');
    if (row) row.classList.add('adopted');
    buzz(8);
    await updateTask(id, { project_id: pid });
    const p = DATA.projects.find(x => x.id == pid);
    toast('שויכה ל' + (p ? p.name : 'פרויקט'));
  });
  // פרויקטים
  $$('[data-toggle-project]').forEach(el => el.onclick = e => {
    if (e.target.closest('[data-edit-project]')) return;
    const id = +el.dataset.toggleProject;
    OPEN_PROJECTS.has(id) ? OPEN_PROJECTS.delete(id) : OPEN_PROJECTS.add(id);
    render();
  });
  $$('[data-toggle-archive]').forEach(el => el.onclick = () => {
    SHOW_ORPHAN_ARCHIVE = !SHOW_ORPHAN_ARCHIVE;
    render();
  });
  if ($('#goto-stale')) $('#goto-stale').onclick = () => {
    VIEW = 'projects';
    localStorage.setItem('tasks_view', VIEW);
    SHOW_ORPHAN_ARCHIVE = true;
    render();
  };
  $$('[data-edit-project]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    openProjectModal(+b.dataset.editProject);
  });
  $$('[data-toggle-pdone]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    const id = +b.dataset.togglePdone;
    SHOW_DONE_TASKS.has(id) ? SHOW_DONE_TASKS.delete(id) : SHOW_DONE_TASKS.add(id);
    render();
  });
  $$('[data-toggle-pnever]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    const id = +b.dataset.togglePnever;
    SHOW_NEVER_TASKS.has(id) ? SHOW_NEVER_TASKS.delete(id) : SHOW_NEVER_TASKS.add(id);
    render();
  });
  $$('[data-project-addbtn]').forEach(b => b.onclick = () => addProjectTask(+b.dataset.projectAddbtn));
  $$('[data-project-input]').forEach(inp => inp.onkeydown = e => {
    if (e.key === 'Enter') addProjectTask(+inp.dataset.projectInput);
  });
  const np = $('#btn-new-project');
  if (np) np.onclick = () => openProjectModal(null);
  // נצחונות
  const cb = $('#btn-celebrate');
  if (cb) cb.onclick = () => confetti(220);
  $$('[data-reopen]').forEach(b => b.onclick = async () => {
    await api('task_reopen', { id: +b.dataset.reopen });
    await reload();
    toast('חזרה לרשימה');
  });
  $$('[data-reopen-item]').forEach(b => b.onclick = async () => {
    await toggleItemDone(+b.dataset.reopenItem);
    toast('חזר לרשימת הרעיונות');
  });
  // הדרכות
  $$('[data-tedit]').forEach(el => el.onclick = e => {
    if (e.target.closest('[data-copy],[data-copytraining],[data-course-open],[data-pay],[data-fu],a')) return;
    if (String(el.dataset.tedit).startsWith('course-')) { openCourseSession(+String(el.dataset.tedit).slice(7)); return; }
    openTrainingSheet(el.dataset.tedit);
  });
  $$('[data-open-course]').forEach(b => b.onclick = () => openCourse(+b.dataset.openCourse, 'ov'));
  $$('[data-course-open]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    openCourse(+b.dataset.course, b.dataset.courseOpen, { focusDate: b.dataset.cdate || '' });
  });
  const bc = $('#btn-courses');
  if (bc) bc.onclick = openCoursesList;
  $$('[data-copy]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    copyText(b.dataset.copy);
  });
  $$('[data-copytraining]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    const t = trainingsList().find(x => x.id == b.dataset.copytraining);
    if (t) copySmart(trainingToText(t), 'פרטי ההדרכה');
  });
  $$('[data-pay]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    const t = trainingsList().find(x => x.id == b.dataset.pay);
    saveTraining({ ...trainingRef(t), pay_received: t.pay_received == 1 ? 0 : 1 }, { quiet: true });
    if (t.pay_received != 1) confetti(50, b);
  });
  $$('[data-fu]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    const t = trainingsList().find(x => x.id == b.dataset.tid);
    const list = fuList(t);
    const i = +b.dataset.fu;
    if (!list[i]) return;
    list[i].done = list[i].done == 1 ? 0 : 1;
    saveTraining({ ...trainingRef(t), followups: fuEncode(list) }, { quiet: true });
  });
  const nt = $('#btn-new-training');
  if (nt) nt.onclick = () => openTrainingSheet(null);
  const tf = $('#toggle-finished');
  if (tf) tf.onclick = () => { SHOW_FINISHED_TRAININGS = !SHOW_FINISHED_TRAININGS; render(); };
  const gt = $('#goto-trainings');
  if (gt) gt.onclick = () => { VIEW = 'trainings'; localStorage.setItem('tasks_view', VIEW); render(); };
}

async function addProjectTask(pid) {
  const inp = $(`[data-project-input="${pid}"]`);
  const title = inp.value.trim();
  if (!title) return;
  inp.value = '';
  await createTask({ title, project_id: pid, status: 'next' });
}

/* ---------- פעולות ---------- */
async function createTask(fields) {
  try {
    const { task } = await api('task_create', fields);
    DATA.tasks.push(task);
    render();
    toast('נוספה: ' + task.title);
  } catch (e) { toast('אופס, לא נשמר — ' + e.message); }
}

async function updateTask(id, fields) {
  const t = DATA.tasks.find(x => x.id == id);
  const backup = { ...t };
  Object.assign(t, fields);
  saveCache();
  render();
  try {
    const { task } = await api('task_update', { id, ...fields });
    Object.assign(t, task);
    saveCache();
  } catch (e) {
    // בלי רשת לא זורקים את השינוי — נכנס לתור ומסונכרן אחר כך, בדיוק כמו בהדרכות.
    // קודם כל כישלון רשת החזיר את המצב אחורה והציג "לא נשמר", וזה מה שקרה בכוכב.
    if (e.isNetwork) {
      OFFLINE = true;
      queuePush('task_update', { id, ...fields });
      updateOfflineBadge();
      return;
    }
    Object.assign(t, backup);
    saveCache();
    render();
    toast('אופס, לא נשמר — ' + e.message);
  }
}

async function completeTask(id, btn) {
  const card = btn.closest('.task-card');
  btn.classList.add('checked');
  confetti(60, btn);
  if (card) card.classList.add('completing');
  const t = DATA.tasks.find(x => x.id == id);
  setTimeout(async () => {
    t.status = 'done';
    t.completed_at = new Date().toISOString().slice(0, 19).replace('T', ' ');
    render();
    // הרגע הכי טבעי לשרשר: "סיימתי להכין — עכשיו צריך להפיץ"
    toastActions(PRAISES[Math.floor(Math.random() * PRAISES.length)], [
      { label: 'המשך', fn: () => openFollowUp(t) },
      { label: 'ביטול', fn: async () => { await api('task_reopen', { id }); await reload(); } },
    ]);
    try {
      await api('task_complete', { id });
    } catch (e) { toast('אופס, לא נשמר — ' + e.message); await reload(); }
  }, 450);
}

/* ============ מחיקה בקו עיפרון ============ */
/* גוררים אופקית על כרטיס משימה — נמתח קו עיפרון לרוחבו, ואם חוצים את הסף
   המשימה נמחקת (עם ביטול בטוסט). רטט קצר מסמן את ההתחלה, החצייה והמחיקה. */

function buzz(pattern) {
  try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (e) {}
}

const STRIKE_THRESHOLD = 0.55;   // חלק מרוחב הכרטיס שצריך לחצות

function enableStrikeDelete(card) {
  const id = +card.dataset.task;
  if (!id) return;
  let startX = 0, startY = 0, active = false, decided = false, line = null, crossed = false;
  let pid = null;   // רק המצביע שהתחיל את הגרירה נחשב — אצבע שנייה או עכבר אחר לא יאפסו אותה
  let holdTimer = null;

  const cleanup = () => {
    document.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerup', onUp);
    document.removeEventListener('pointercancel', onUp);
    if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
    if (line) { line.remove(); line = null; }
    if (pid !== null) {
      try { card.releasePointerCapture(pid); } catch (err) {}
    }
    card.classList.remove('striking', 'strike-armed');
    active = false; decided = false; crossed = false; pid = null;
  };

  const onMove = e => {
    if (pid !== null && e.pointerId !== pid) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (!decided) {
      if (Math.abs(dx) < 12 && Math.abs(dy) < 12) return;
      // מחליטים פעם אחת: תנועה אופקית = מחיקה, אנכית = גלילה רגילה
      decided = true;
      if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
      if (Math.abs(dx) < Math.abs(dy) * 1.3) { cleanup(); return; }
      if (SELECT_MODE) return;   // במצב בחירה לא מוחקים בגרירה
      active = true;
      // תופסים את המצביע רק אחרי שהחלטנו שזו גרירה — אחרת לחיצה רגילה
      // לא מגיעה ל-[data-edit] והגיליון לא נפתח.
      try { card.setPointerCapture(e.pointerId); } catch (err) {}
      card.classList.add('striking');
      line = document.createElement('div');
      line.className = 'strike-line';
      card.appendChild(line);
      buzz(6);
    }
    if (!active) return;
    e.preventDefault();
    const w = card.getBoundingClientRect().width;
    const frac = Math.min(1, Math.abs(dx) / w);
    line.style.width = (frac * 100) + '%';
    // הקו נמתח מנקודת ההתחלה בכיוון האצבע. חייב להיות left/right פיזי ולא
    // inset-inline — בעברית (RTL) הלוגי מתהפך והקו יצא מהצד ההפוך לגרירה.
    if (dx < 0) { line.style.right = '0'; line.style.left = 'auto'; }
    else { line.style.left = '0'; line.style.right = 'auto'; }
    const nowCrossed = frac >= STRIKE_THRESHOLD;
    if (nowCrossed !== crossed) {
      crossed = nowCrossed;
      card.classList.toggle('strike-armed', crossed);
      if (crossed) buzz(12);
    }
  };

  const onUp = e => {
    if (e && pid !== null && e.pointerId !== pid) return;
    const didCross = crossed;
    cleanup();
    if (didCross) {
      buzz([18, 40, 18]);
      strikeDeleteTask(id, card);
    }
  };

  card.addEventListener('pointerdown', e => {
    // רק גרירה ישירה על הכרטיס — לא על הכפתורים שבתוכו
    if (e.target.closest('button, a, select, input, textarea')) return;
    if (pid !== null) return;                 // גרירה אחת בכל פעם
    pid = e.pointerId;
    startX = e.clientX; startY = e.clientY;
    decided = false; active = false; crossed = false;
    document.addEventListener('pointermove', onMove, { passive: false });
    document.addEventListener('pointerup', onUp);
    document.addEventListener('pointercancel', onUp);
    // לחיצה ארוכה נכנסת לבחירה מרובה בלי לפתוח את הגיליון
    holdTimer = setTimeout(() => {
      holdTimer = null;
      if (decided || active) return;
      suppressTaskClick = true;
      setTimeout(() => { suppressTaskClick = false; }, 500);
      buzz(12);
      toggleSelected(id);
      cleanup();
    }, 420);
  });
}

/* מחיקה רכה: הג'סטה קלה לעשות בטעות, ולכן היא מעבירה ל-dropped (נעלם מכל
   התצוגות אבל שמור) ולא מוחקת מהשרת. ביטול הוא פשוט החזרת הסטטוס הקודם. */
async function strikeDeleteTask(id, card) {
  const t = DATA.tasks.find(x => x.id == id);
  if (!t) return;
  const prevStatus = t.status;
  if (card) card.classList.add('struck-out');
  await new Promise(r => setTimeout(r, 240));
  await updateTask(id, { status: 'dropped' });
  toastActions('נמחקה', [{
    label: 'ביטול',
    fn: () => { buzz(6); updateTask(id, { status: prevStatus }); },
  }]);
}

/* ============ בחירה מרובה ============ */

function selectedIds() { return [...SELECTING]; }

function toggleSelected(id) {
  id = +id;
  if (!id) return;
  SELECT_MODE = true;
  if (SELECTING.has(id)) SELECTING.delete(id);
  else SELECTING.add(id);
  const card = $(`.task-card[data-task="${id}"]`);
  if (card) card.classList.toggle('selected', SELECTING.has(id));
  syncBulkBar();
}

function exitSelect() {
  SELECT_MODE = false;
  SELECTING.clear();
  $$('.task-card.selected').forEach(c => c.classList.remove('selected'));
  syncBulkBar();
}

function enterSelectMode() {
  if (!['now', 'projects', 'all'].includes(VIEW)) {
    toast('בחירה מרובה עובדת בעכשיו, בפרויקטים ובכל');
    return;
  }
  SELECT_MODE = true;
  syncBulkBar();
  toast('לחצי על משימות לבחירה · לחיצה ארוכה גם נכנסת לבחירה');
}

function syncBulkBar() {
  const bar = $('#bulk-bar');
  if (!bar) return;
  const on = SELECT_MODE;
  const n = SELECTING.size;
  bar.classList.toggle('hidden', !on);
  $('#app').classList.toggle('selecting', on);
  const btn = $('#btn-select');
  if (btn) btn.classList.toggle('on', on);
  const count = $('#bulk-count');
  if (count) count.textContent = n ? (n === 1 ? 'משימה אחת' : n + ' משימות') : 'בחרי משימות';
  ['bulk-complete', 'bulk-edit', 'bulk-drop'].forEach(id => {
    const b = $('#' + id);
    if (b) b.disabled = !n;
  });
}

async function runOps(ops, okMsg) {
  try {
    await api('ops', { ops });
    if (okMsg) toast(okMsg);
  } catch (e) {
    if (e.isNetwork) {
      OFFLINE = true;
      queuePush('ops', { ops });
      updateOfflineBadge();
      toast('נשמר במכשיר — יסונכרן כשתחזור הרשת');
    } else {
      toast('אופס — ' + e.message);
      await reload();
    }
  }
}

async function bulkComplete() {
  const ids = selectedIds();
  if (!ids.length) return;
  const now = new Date().toISOString().slice(0, 19).replace('T', ' ');
  ids.forEach(id => {
    const t = DATA.tasks.find(x => x.id == id);
    if (t) { t.status = 'done'; t.completed_at = now; t.is_next = 0; }
  });
  exitSelect();
  saveCache();
  render();
  confetti(120);
  await runOps(ids.map(id => ({ action: 'task_complete', id })),
    ids.length === 1 ? 'בוצעה!' : ids.length + ' בוצעו!');
}

async function bulkDrop() {
  const ids = selectedIds();
  if (!ids.length) return;
  const backups = ids.map(id => {
    const t = DATA.tasks.find(x => x.id == id);
    return t ? { id, status: t.status } : null;
  }).filter(Boolean);
  ids.forEach(id => {
    const t = DATA.tasks.find(x => x.id == id);
    if (t) t.status = 'dropped';
  });
  exitSelect();
  saveCache();
  render();
  await runOps(ids.map(id => ({ action: 'task_update', id, status: 'dropped' })));
  toastActions(ids.length === 1 ? 'נמחקה' : ids.length + ' נמחקו', [{
    label: 'ביטול',
    fn: async () => {
      backups.forEach(({ id, status }) => {
        const t = DATA.tasks.find(x => x.id == id);
        if (t) t.status = status;
      });
      saveCache();
      render();
      await runOps(backups.map(({ id, status }) => ({ action: 'task_update', id, status })));
    },
  }]);
}

function openBulkEditModal() {
  const ids = selectedIds();
  if (!ids.length) return;
  const chipRow = (field, dict, useShort = false) => Object.entries(dict).map(([k, v]) => `
    <button class="chip c-${v.color}" data-bulk-chip="${field}" data-val="${k}">
      ${ic(v.icon || 'check', 14)}${useShort ? v.short : v.label}
    </button>`).join('');

  openModal(`
    <h3>${ic('settings', 20)} הגדרות ל-${ids.length} משימות</h3>
    <p style="color:var(--ink-soft);font-size:.85rem;margin-bottom:14px">רק מה שתבחרי ישתנה. השאר יישאר כמו שהוא.</p>
    <div class="field">
      <div class="field-label">${ic('listTodo', 13)} סטטוס</div>
      <div class="chips">${Object.entries(STATUS).filter(([k]) => k !== 'done').map(([k, v]) => `
        <button class="chip c-${v.color === 'gray' ? 'sky' : v.color}" data-bulk-chip="status" data-val="${k}">${v.label}</button>`).join('')}
      </div>
    </div>
    <div class="field">
      <div class="field-label">${ic('folder', 13)} פרויקט</div>
      <select id="bulk-project">
        <option value="__keep">לא לשנות</option>
        <option value="">בלי פרויקט</option>
        ${liveProjects().map(p =>
          `<option value="${p.id}">${esc(p.name)}</option>`).join('')}
      </select>
    </div>
    <div class="field">
      <div class="field-label">${ic('mapPin', 13)} איפה זה קורה</div>
      <div class="chips">${chipRow('context', CONTEXTS)}</div>
    </div>
    <div class="field">
      <div class="field-label">${ic('zap', 13)} כמה אנרגיה זה דורש</div>
      <div class="chips">${chipRow('energy', ENERGY, true)}</div>
    </div>
    <div class="field">
      <div class="field-label">${ic('clock', 13)} כמה זמן / גודל</div>
      <div class="chips">${chipRow('size', SIZE)}</div>
    </div>
    <div class="sheet-actions">
      <button class="btn btn-ghost" id="bulk-edit-cancel">ביטול</button>
      <button class="btn btn-primary" id="bulk-edit-save">החלה על כולן</button>
    </div>`);

  const fields = {};
  $$('#modal [data-bulk-chip]').forEach(b => b.onclick = () => {
    const field = b.dataset.bulkChip, val = b.dataset.val;
    const turningOff = fields[field] === val;
    if (turningOff) delete fields[field];
    else fields[field] = val;
    $$(`#modal [data-bulk-chip="${field}"]`).forEach(x => x.classList.toggle('on', !turningOff && x.dataset.val === val));
  });
  $('#bulk-edit-cancel').onclick = closeModal;
  $('#bulk-edit-save').onclick = async () => {
    const proj = $('#bulk-project').value;
    if (proj !== '__keep') fields.project_id = proj === '' ? null : +proj;
    if (!Object.keys(fields).length) { toast('לא נבחר מה לשנות'); return; }
    closeModal();
    await bulkApply(ids, fields);
  };
}

async function bulkApply(ids, fields) {
  ids.forEach(id => {
    const t = DATA.tasks.find(x => x.id == id);
    if (t) Object.assign(t, fields);
  });
  exitSelect();
  saveCache();
  render();
  await runOps(ids.map(id => ({ action: 'task_update', id, ...fields })),
    ids.length === 1 ? 'עודכנה' : ids.length + ' עודכנו');
}

/* ---------- פופ־אובר דחייה ---------- */
function closeDeferPop() { $$('.defer-pop').forEach(p => p.remove()); }

function openDeferPop(id, anchor) {
  closeDeferPop();
  const pop = document.createElement('div');
  pop.className = 'defer-pop';
  pop.innerHTML = `
    <button data-why="energy">${ic('batteryFull', 16)} זה דורש יותר אנרגיה</button>
    <button data-why="big">${ic('hourglass', 16)} זה גדול מדי לעכשיו</button>
    <button data-why="out">${ic('mapPin', 16)} זה בכלל בחוץ</button>
    <button data-why="home">${ic('home', 16)} זה בכלל בבית</button>
    <button data-why="tomorrow">${ic('moon', 16)} לא היום, אולי מחר</button>
    <button data-why="someday">${ic('cloudSun', 16)} מתישהו, לא דחוף</button>
    <button data-why="never">${ic('ban', 16)} כבר לא יקרה</button>`;
  document.body.appendChild(pop);
  const r = anchor.getBoundingClientRect();
  pop.style.top = Math.min(window.innerHeight - pop.offsetHeight - 12, r.bottom + 6 + window.scrollY) + 'px';
  pop.style.left = Math.max(10, r.left - pop.offsetWidth + 24) + 'px';

  pop.querySelectorAll('button').forEach(b => b.onclick = () => {
    const why = b.dataset.why;
    closeDeferPop();
    const fields = {};
    if (why === 'energy') fields.energy = 'high';
    if (why === 'big') fields.size = 'big';
    if (why === 'out') fields.context = 'out';
    if (why === 'home') fields.context = 'home';
    if (why === 'someday') fields.status = 'someday';
    if (why === 'never') fields.status = 'never';
    if (why === 'tomorrow') {
      const tmrw = new Date();
      tmrw.setDate(tmrw.getDate() + 1);
      tmrw.setHours(5, 0, 0, 0);
      fields.snoozed_until = tmrw.toISOString().slice(0, 19).replace('T', ' ');
    }
    updateTask(id, fields);
    toast('סודר — זה יחכה לזמן הנכון');
  });

  setTimeout(() => {
    document.addEventListener('click', function h(e) {
      if (!pop.contains(e.target)) { closeDeferPop(); document.removeEventListener('click', h); }
    });
  }, 10);
}

/* ---------- גיליון עריכה ---------- */
function openTaskSheet(id, prefill = null) {
  EDITING = id ? { ...DATA.tasks.find(t => t.id == id) } : {
    title: '', notes: '', project_id: '', status: 'inbox',
    context: '', energy: '', size: '', due_date: '', is_next: 0,
    ...(prefill || {}),
  };
  const t = EDITING;
  const isNew = !id;

  const chipRow = (field, dict, useShort = false) => Object.entries(dict).map(([k, v]) => `
    <button class="chip c-${v.color} ${t[field] === k ? 'on' : ''}" data-sheet-chip="${field}" data-val="${k}">
      ${ic(v.icon || 'check', 14)}${useShort ? v.short : v.label}
    </button>`).join('');

  $('#task-sheet').innerHTML = `
    <div class="sheet-handle"></div>
    <h3>${isNew ? 'משימה חדשה' : 'עריכת משימה'}</h3>
    ${isNew ? '<div id="sheet-followup-hint" class="followup-hint"></div>' : ''}
    <div id="sheet-draft-slot"></div>
    <div class="field">
      <input type="text" id="sheet-title" placeholder="מה המשימה?" value="${esc(t.title)}">
    </div>
    <div class="field">
      <textarea id="sheet-notes" placeholder="הערות (לא חובה)">${esc(t.notes)}</textarea>
    </div>
    <div class="row-2">
      <div class="field">
        <div class="field-label">${ic('folder', 13)} פרויקט</div>
        <select id="sheet-project">
          <option value="">בלי פרויקט</option>
          ${liveProjects().map(p =>
            `<option value="${p.id}" ${t.project_id == p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <div class="field-label">${ic('calendar', 13)} תאריך יעד</div>
        <input type="date" id="sheet-due" value="${esc(t.due_date)}">
      </div>
    </div>
    <div class="field">
      <div class="field-label">${ic('listTodo', 13)} סטטוס</div>
      <div class="chips">${Object.entries(STATUS).filter(([k]) => k !== 'done').map(([k, v]) => `
        <button class="chip c-${v.color === 'gray' ? 'sky' : v.color} ${t.status === k ? 'on' : ''}" data-sheet-chip="status" data-val="${k}">${v.label}</button>`).join('')}
      </div>
    </div>
    <div class="field">
      <div class="field-label">${ic('mapPin', 13)} איפה זה קורה</div>
      <div class="chips">${chipRow('context', CONTEXTS)}</div>
    </div>
    <div class="field">
      <div class="field-label">${ic('zap', 13)} כמה אנרגיה זה דורש</div>
      <div class="chips">${chipRow('energy', ENERGY, true)}</div>
    </div>
    <div class="field">
      <div class="field-label">${ic('clock', 13)} כמה זמן / גודל</div>
      <div class="chips">${chipRow('size', SIZE)}</div>
    </div>
    ${!isNew ? `
    <button class="btn btn-ghost followup-btn" id="sheet-followup">
      ${ic('cornerDownLeft', 16)} משימת המשך באותו פרויקט
    </button>` : ''}
    <div class="sheet-actions">
      ${!isNew ? `<button class="btn btn-danger" id="sheet-delete" title="מחיקה">${ic('trash', 17)}</button>` : ''}
      <button class="btn btn-ghost" id="sheet-copyall" title="העתקת כל הפרטים — להדבקה בשיחה עם הבינה">${ic('copy', 16)}</button>
      <button class="btn btn-ghost" id="sheet-cancel">ביטול</button>
      <button class="btn btn-primary" id="sheet-save">${isNew ? 'הוספה' : 'שמירה'}</button>
    </div>`;

  $('#task-sheet').classList.remove('hidden');
  $('#sheet-backdrop').classList.remove('hidden');
  if (isNew) $('#sheet-title').focus();

  $$('#task-sheet [data-sheet-chip]').forEach(b => b.onclick = () => {
    const f = b.dataset.sheetChip, v = b.dataset.val;
    EDITING[f] = EDITING[f] === v ? '' : v;
    if (f === 'status' && EDITING.status === '') EDITING.status = 'inbox';
    // רענון הצ'יפים בלבד
    $$(`#task-sheet [data-sheet-chip="${f}"]`).forEach(x =>
      x.classList.toggle('on', x.dataset.val === EDITING[f]));
    touchSheet();
  });

  /* ---- טיוטה מקומית ---- */
  const collectTask = () => ({
    title: $('#sheet-title').value.trim(),
    notes: $('#sheet-notes').value.trim(),
    project_id: $('#sheet-project').value || '',
    due_date: $('#sheet-due').value,
    status: EDITING.status, context: EDITING.context,
    energy: EDITING.energy, size: EDITING.size,
  });
  const applyTask = d => {
    if (d.title !== undefined) $('#sheet-title').value = d.title;
    if (d.notes !== undefined) $('#sheet-notes').value = d.notes;
    if (d.project_id !== undefined) $('#sheet-project').value = d.project_id || '';
    if (d.due_date !== undefined) $('#sheet-due').value = d.due_date;
    ['status', 'context', 'energy', 'size'].forEach(f => {
      if (d[f] === undefined) return;
      EDITING[f] = d[f];
      $$(`#task-sheet [data-sheet-chip="${f}"]`).forEach(x =>
        x.classList.toggle('on', x.dataset.val === EDITING[f]));
    });
  };

  const tDraftId = isNew ? 'new' : id;
  const tExisting = loadFormDraft('task', tDraftId);
  armSheetDraft('task', tDraftId, collectTask);
  if (tExisting && JSON.stringify(tExisting.data) !== SHEET_CTX.base) {
    applyTask(tExisting.data);
    const slot = $('#sheet-draft-slot');
    if (slot) {
      slot.innerHTML = draftBanner(tExisting.at);
      $('#draft-drop').onclick = () => {
        clearFormDraft('task', tDraftId);
        closeSheet({ discard: true });
        openTaskSheet(id, prefill);
        toast('הטיוטה נמחקה — חזרנו למה שנשמר');
      };
    }
  }

  // העתקה חכמה: לוקחת את מה שעל המסך ברגע זה (גם אם עוד לא נשמר)
  $('#sheet-copyall').onclick = () =>
    copySmart(taskToText({ ...t, ...collectTask() }), 'פרטי המשימה');

  $('#sheet-cancel').onclick = () => closeSheet();
  $('#sheet-backdrop').onclick = backdropClose;
  $('#sheet-save').onclick = async () => {
    const fields = collectTask();
    fields.project_id = fields.project_id || null;
    if (!fields.title) { $('#sheet-title').focus(); return; }
    clearFormDraft('task', tDraftId);
    closeSheet({ discard: true });
    if (isNew) await createTask(fields);
    else await updateTask(id, fields);
  };
  const fup = $('#sheet-followup');
  if (fup) fup.onclick = async () => {
    // שומרים קודם את מה שנערך, ואז פותחים משימה חדשה שיורשת את ההקשר
    const fields = collectTask();
    fields.project_id = fields.project_id || null;
    clearFormDraft('task', tDraftId);
    closeSheet({ discard: true });
    if (fields.title) await updateTask(id, fields);
    openFollowUp({ ...fields, id });
  };

  const del = $('#sheet-delete');
  if (del) armDelete(del, async () => {
    clearFormDraft('task', tDraftId);
    closeSheet({ discard: true });
    await api('task_delete', { id });
    DATA.tasks = DATA.tasks.filter(x => x.id != id);
    render();
    toast('נמחקה (אפשר לשחזר מההיסטוריה)');
  });
}

/** משימת המשך: יורשת פרויקט והקשר מהמשימה שהסתיימה, כך שהשרשור נשאר במקום אחד. */
function openFollowUp(prev) {
  if (!prev) return;
  openTaskSheet(null, {
    project_id: prev.project_id || '',
    context: prev.context || '',
    energy: prev.energy || '',
    status: 'next',
  });
  const hint = $('#sheet-followup-hint');
  if (hint && prev.title) hint.textContent = 'ממשיך את: ' + prev.title;
}

/* ============ טיוטה מקומית לטפסים ============ */
/* כל הקלדה בטופס נשמרת במכשיר. גם אם נסגר בטעות, קרסה סוללה או נכנסה שיחה —
   התוכן חוזר בפתיחה הבאה. מחיקה היא תמיד פעולה מפורשת. */

const DRAFT_TTL_DAYS = 14;
const dKey = (kind, id) => `tasks_formdraft_${kind}_${id == null ? 'new' : id}`;

function saveFormDraft(kind, id, data) {
  try { localStorage.setItem(dKey(kind, id), JSON.stringify({ at: Date.now(), data })); } catch (e) {}
}
function loadFormDraft(kind, id) {
  try {
    const raw = localStorage.getItem(dKey(kind, id));
    if (!raw) return null;
    const o = JSON.parse(raw);
    if (!o || !o.data) return null;
    if (Date.now() - (o.at || 0) > DRAFT_TTL_DAYS * 864e5) { clearFormDraft(kind, id); return null; }
    return o;
  } catch (e) { return null; }
}
function clearFormDraft(kind, id) {
  try { localStorage.removeItem(dKey(kind, id)); } catch (e) {}
}

// SHEET_CTX מחזיק את מה שצריך כדי לדעת אם יש שינויים ואיך לשמור אותם
let SHEET_CTX = null;
let SHEET_AUTOSAVE_TIMER = null;

function sheetSnapshot() {
  try { return SHEET_CTX ? JSON.stringify(SHEET_CTX.collect()) : null; } catch (e) { return null; }
}
function isSheetDirty() {
  if (!SHEET_CTX) return false;
  const now = sheetSnapshot();
  return now !== null && now !== SHEET_CTX.base;
}

/** נקרא בכל שינוי בטופס (גם מצ׳יפים שלא מפיקים אירוע input). */
function touchSheet() {
  if (!SHEET_CTX) return;
  clearTimeout(SHEET_AUTOSAVE_TIMER);
  SHEET_AUTOSAVE_TIMER = setTimeout(() => {
    if (!SHEET_CTX) return;
    if (isSheetDirty()) saveFormDraft(SHEET_CTX.kind, SHEET_CTX.id, SHEET_CTX.collect());
  }, 400);
}

/** מחבר את מנגנון הטיוטה לגיליון הפתוח. */
function armSheetDraft(kind, id, collect) {
  SHEET_CTX = { kind, id, collect, base: null };
  SHEET_CTX.base = sheetSnapshot();
  const sheet = $('#task-sheet');
  sheet.oninput = touchSheet;
  sheet.onchange = touchSheet;
}

function draftBanner(when) {
  const ago = timeAgo(new Date(when).toISOString().slice(0, 19).replace('T', ' '));
  return `
  <div class="draft-banner" id="draft-banner">
    ${ic('cloudOff', 15)}
    <span>שוחזרה טיוטה שלא נשמרה (${esc(ago)})</span>
    <button type="button" class="btn btn-danger draft-drop" id="draft-drop">${ic('trash', 14)} מחיקת הטיוטה</button>
  </div>`;
}

/* ============ סגירת גיליון ============ */

function closeSheet(opts) {
  const discard = opts && opts.discard;
  if (SHEET_CTX) {
    clearTimeout(SHEET_AUTOSAVE_TIMER);
    if (discard) {
      clearFormDraft(SHEET_CTX.kind, SHEET_CTX.id);
    } else if (isSheetDirty()) {
      // לא זורקים כלום בשקט — שומרים ומודיעים
      saveFormDraft(SHEET_CTX.kind, SHEET_CTX.id, SHEET_CTX.collect());
      toast('נשמרה טיוטה מקומית — התוכן יחזור בפתיחה הבאה');
    }
  }
  SHEET_CTX = null;
  const sheet = $('#task-sheet');
  sheet.oninput = null;
  sheet.onchange = null;
  sheet.classList.add('hidden');
  sheet.classList.remove('wide');
  $('#sheet-backdrop').classList.add('hidden');
  EDITING = null;
}

/** לחיצה על הרקע: לא סוגרת טופס עם שינויים שלא נשמרו — זה מה שגרם לאיבוד תוכן. */
function backdropClose() {
  if (isSheetDirty()) {
    toast('יש שינויים שלא נשמרו — שמירה, או ביטול כדי לצאת');
    return;
  }
  closeSheet({ discard: true });
}

/* ============ חיפוש גלובלי ============ */
/* עובר על כל סוגי התוכן. "חכם" במובן שהוא סבלני: מתעלם מניקוד, מגרשיים ומפיסוק,
   מזהה אותיות סופיות (ם/ן/ץ/ף/ך) כרגילות, ומאפשר כמה מילים בכל סדר. */

const FINALS = { 'ף': 'פ', 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ץ': 'צ' };

function norm(s) {
  return String(s == null ? '' : s)
    .toLowerCase()
    .replace(/[֑-ׇ]/g, '')                  // ניקוד וטעמים
    .replace(/[״”“"'׳’`]/g, '')                        // גרשיים למיניהם
    .replace(/[ףךםןץ]/g, c => FINALS[c])              // אותיות סופיות
    .replace(/[^0-9a-zא-ת]+/g, ' ')
    .trim();
}

function snippet(text, terms, len = 120) {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  const low = s.toLowerCase();
  let pos = -1;
  for (const t of terms) {
    const p = low.indexOf(t);
    if (p >= 0 && (pos < 0 || p < pos)) pos = p;
  }
  if (s.length <= len) return s;
  if (pos < 0) return s.slice(0, len) + '…';
  const start = Math.max(0, pos - 40);
  return (start > 0 ? '…' : '') + s.slice(start, start + len) + (start + len < s.length ? '…' : '');
}

const SEARCH_TYPES = {
  task:     { label: 'משימה',   icon: 'listTodo',     color: 'coral' },
  project:  { label: 'פרויקט',  icon: 'folder',       color: 'teal' },
  training: { label: 'הדרכה',   icon: 'presentation', color: 'lilac' },
  app:      { label: 'אפליקציה', icon: 'lightbulb',   color: 'peach' },
  item:     { label: 'רעיון',   icon: 'sparkles',     color: 'sky' },
  prompt:   { label: 'פרומפט',  icon: 'messageSquare', color: 'rose' },
  course:   { label: 'השתלמות', icon: 'graduationCap', color: 'teal' },
};

function searchAll(q) {
  const terms = norm(q).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const results = [];

  // fields: [text, weight] — כותרת מקבלת משקל גבוה מגוף
  const add = (type, id, title, subtitle, fields, badge) => {
    const parts = fields.map(f => norm(f[0]));
    const hay = parts.join(' | ');
    if (!terms.every(t => hay.includes(t))) return;
    let score = 0;
    terms.forEach(t => {
      fields.forEach((f, i) => { if (parts[i].includes(t)) score += f[1]; });
      if (parts[0].split(' ').some(w => w === t)) score += 6;   // התאמת מילה שלמה בכותרת
      if (parts[0].startsWith(t)) score += 4;
    });
    const bodyText = fields.slice(1).map(f => f[0]).filter(Boolean).join(' · ');
    results.push({ type, id, title, subtitle, badge, score, snippet: bodyText ? snippet(bodyText, terms) : '' });
  };

  const projName = pid => (DATA.projects.find(p => p.id == pid) || {}).name || '';

  DATA.tasks.forEach(t => {
    const st = STATUS[t.status] || {};
    add('task', t.id, t.title, [projName(t.project_id), st.label].filter(Boolean).join(' · '),
        [[t.title, 10], [t.notes, 3]],
        t.status === 'done' ? 'בוצע' : t.status === 'draft' ? 'ממתין לאישור' : t.status === 'never' ? 'כבר לא יקרה' : '');
  });

  DATA.projects.forEach(p => add('project', p.id, p.name, '', [[p.name, 10], [p.notes, 3]]));

  (DATA.trainings || []).forEach(t => {
    add('training', t.id, t.topic || t.place || 'הדרכה',
        [t.place, t.date ? trainingDateLabel(t) : ''].filter(Boolean).join(' · '),
        [[t.topic, 10], [t.place, 6], [t.contact_name, 5], [t.contact_role, 3], [t.contact_phone, 3], [t.contact_email, 3],
         [t.audience, 3], [t.ideas, 3], [t.tools, 3], [t.message, 3], [t.structure, 3], [t.equipment, 3],
         [t.style, 3], [t.pay_process, 2], [t.pay_amount, 2], [t.notes, 3], [t.followups, 2]],
        t.date && t.date < todayStr() ? 'הסתיימה' : '');
  });

  (DATA.courses || []).forEach(c => {
    const ss = courseSessions(c);
    add('course', c.id, c.name, c.number ? `מס' ${c.number}` : '',
        [[c.name, 10], [c.number, 6], [c.summary, 3], [ss.map(s => s.topic).join(' '), 5],
         [ss.map(s => s.content).join(' '), 2], [ss.map(s => s.facilitator).join(' '), 2],
         [c.assignment, 3], [rubricToText(courseRubric(c)), 2], [c.notes, 3]]);
  });

  (DATA.apps || []).forEach(a =>
    add('app', a.id, a.name, '', [[a.name, 10], [a.notes, 3]], a.status === 'done' ? 'הושלמה' : ''));

  (DATA.app_items || []).forEach(it => {
    const appName = ((DATA.apps || []).find(a => a.id == it.app_id) || {}).name || '';
    add(it.kind === 'prompt' ? 'prompt' : 'item', it.id, it.title || '(בלי כותרת)',
        appName, [[it.title, 10], [it.body, 4]], it.done == 1 ? 'בוצע' : '');
  });

  return results.sort((a, b) => b.score - a.score);
}

let SEARCH_Q = '';

function renderSearchResults() {
  const box = $('#gs-results');
  if (!box) return;
  const q = SEARCH_Q.trim();
  if (!q) {
    box.innerHTML = `<div class="gs-hint">${ic('search', 34)}<p>אפשר לחפש בכל מה שיש — משימות, פרויקטים, הדרכות, רעיונות ופרומפטים</p></div>`;
    return;
  }
  const res = searchAll(q);
  $('#gs-count').textContent = res.length ? res.length : '';
  if (!res.length) {
    box.innerHTML = `<div class="gs-hint">${ic('coffee', 34)}<p>אין תוצאות ל"${esc(q)}"</p></div>`;
    return;
  }
  box.innerHTML = res.slice(0, 60).map(r => {
    const ty = SEARCH_TYPES[r.type];
    return `
    <button class="gs-row" data-goto="${r.type}:${r.id}">
      <span class="tag t-${ty.color} gs-type">${ic(ty.icon, 11)}${ty.label}</span>
      <span class="gs-main">
        <span class="gs-title">${esc(r.title)}</span>
        ${r.snippet ? `<span class="gs-snip">${esc(r.snippet)}</span>` : ''}
      </span>
      ${r.subtitle ? `<span class="gs-sub">${esc(r.subtitle)}</span>` : ''}
      ${r.badge ? `<span class="tag t-gray">${esc(r.badge)}</span>` : ''}
    </button>`;
  }).join('') + (res.length > 60 ? `<div class="gs-hint" style="padding:12px"><p class="sub">מוצגות 60 מתוך ${res.length} — אפשר לצמצם את החיפוש</p></div>` : '');

  $$('#gs-results [data-goto]').forEach(b => b.onclick = () => {
    const [type, id] = b.dataset.goto.split(':');
    gotoResult(type, +id);
  });
}

function gotoResult(type, id) {
  closeModal();
  if (type === 'task') { openTaskSheet(id); return; }
  if (type === 'training') { VIEW = 'trainings'; render(); openTrainingSheet(id); return; }
  if (type === 'course') { VIEW = 'trainings'; render(); openCourse(id); return; }
  if (type === 'project') {
    const p = DATA.projects.find(x => x.id == id);
    VIEW = (p && p.status === 'idea') ? 'ideas' : 'projects';
    OPEN_PROJECTS.add(id); render();
    setTimeout(() => $(`[data-project-card="${id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
    return;
  }
  if (type === 'app') {
    VIEW = 'ideas'; IDEAS_SEARCH = ''; OPEN_APPS.add(id);
    if ((DATA.apps.find(a => a.id == id) || {}).status === 'done') SHOW_DONE_APPS = true;
    render();
    return;
  }
  // רעיון או פרומפט — לפתוח את המיכל שלו ולגלול אליו
  const it = (DATA.app_items || []).find(x => x.id == id);
  if (!it) return;
  VIEW = 'ideas'; IDEAS_SEARCH = ''; OPEN_APPS.add(+it.app_id);
  if (it.done == 1) SHOW_DONE_ITEMS.add(+it.app_id);
  if (it.kind === 'prompt') EXPANDED_PROMPTS.add(it.id);
  render();
  setTimeout(() => {
    const row = $(`[data-row="${id}"]`);
    if (row) { row.scrollIntoView({ behavior: 'smooth', block: 'center' }); row.classList.add('gs-flash'); }
  }, 60);
}

function openSearchModal() {
  SEARCH_Q = '';
  openModal(`
    <div class="gs-head">
      ${ic('search', 20)}
      <input type="text" id="gs-input" placeholder="לחפש בכל המערכת..." autocomplete="off">
      <span class="count" id="gs-count"></span>
      <button class="corner-btn" id="gs-close" title="סגירה">${ic('x', 18)}</button>
    </div>
    <div id="gs-results" class="gs-results"></div>`);
  $('#modal').classList.add('modal-search');
  renderSearchResults();
  const inp = $('#gs-input');
  inp.focus();
  inp.oninput = () => { SEARCH_Q = inp.value; renderSearchResults(); };
  inp.onkeydown = e => {
    if (e.key === 'Enter') { const first = $('#gs-results [data-goto]'); if (first) first.click(); }
  };
  $('#gs-close').onclick = closeModal;
  $('#modal-backdrop').onclick = e => { if (e.target === $('#modal-backdrop')) closeModal(); };
}

/* ---------- מודאלים ---------- */
function openModal(html) {
  $('#modal').innerHTML = html;
  // נפתח מתוך גיליון (למשל סילבוס מתוך טופס הדרכה)? חייב להיות מעליו, לא מאחוריו
  $('#modal-backdrop').classList.toggle('over-sheet', !$('#task-sheet').classList.contains('hidden'));
  $('#modal-backdrop').classList.remove('hidden');
}
function closeModal() {
  $('#modal-backdrop').classList.add('hidden');
  $('#modal-backdrop').classList.remove('over-sheet');
  $('#modal').classList.remove('modal-search', 'modal-wide');
}

function openPasteModal() {
  openModal(`
    <h3>${ic('clipboard', 20)} הדבקת ערימת משימות</h3>
    <p style="color:var(--ink-soft);font-size:.88rem;margin-bottom:12px">כל שורה תהפוך למשימה במלאי. אפשר לתייג אחר כך.</p>
    <textarea id="paste-area" rows="8" placeholder="משימה ראשונה&#10;משימה שנייה&#10;..."></textarea>
    <div class="sheet-actions">
      <button class="btn btn-ghost" id="paste-cancel">ביטול</button>
      <button class="btn btn-primary" id="paste-go">הוספת הכל</button>
    </div>`);
  $('#paste-area').focus();
  $('#paste-cancel').onclick = closeModal;
  $('#paste-go').onclick = async () => {
    const lines = $('#paste-area').value.split('\n').map(s => s.trim()).filter(Boolean);
    if (!lines.length) return;
    closeModal();
    try {
      const res = await api('bulk_add', { tasks: lines.map(title => ({ title, status: 'inbox' })) });
      await reload();
      toast(`נוספו ${res.count} משימות למלאי`);
    } catch (e) { toast('אופס — ' + e.message); }
  };
}

function openProjectModal(id) {
  const p = id ? DATA.projects.find(x => x.id == id) : { name: '', notes: '', color: PROJECT_COLORS[DATA.projects.length % PROJECT_COLORS.length], status: 'active', active_days: '' };
  const curDays = String(p.active_days || '').split(',').map(s => s.trim()).filter(s => s !== '');
  openModal(`
    <h3>${ic('folder', 20)} ${id ? 'עריכת פרויקט' : 'פרויקט חדש'}</h3>
    <div class="field"><input type="text" id="proj-name" placeholder="שם הפרויקט" value="${esc(p.name)}"></div>
    <div class="field"><textarea id="proj-notes" placeholder="על מה הפרויקט? (לא חובה)">${esc(p.notes)}</textarea></div>
    <div class="field">
      <div class="field-label">צבע</div>
      <div class="chips">${PROJECT_COLORS.map(c => `
        <button class="chip" data-color="${c}" style="background:${c};width:38px;height:38px;padding:0;${p.color === c ? 'outline:3px solid var(--ink);outline-offset:2px' : ''}"></button>`).join('')}
      </div>
    </div>
    <div class="field">
      <div class="field-label">מצב</div>
      <div class="chips">
        <button class="chip c-teal ${p.status === 'active' ? 'on' : ''}" data-pstatus="active">${ic('zap', 14)}פעיל</button>
        <button class="chip c-peach ${p.status === 'idea' ? 'on' : ''}" data-pstatus="idea">${ic('lightbulb', 14)}רעיון</button>
        <button class="chip c-lilac ${p.status === 'someday' ? 'on' : ''}" data-pstatus="someday">${ic('cloudSun', 14)}מתישהו</button>
        <button class="chip c-rose ${p.status === 'never' ? 'on' : ''}" data-pstatus="never">${ic('ban', 14)}כבר לא יקרה</button>
        <button class="chip c-sky ${p.status === 'done' ? 'on' : ''}" data-pstatus="done">${ic('check', 14)}הושלם</button>
      </div>
      <div class="day-hint" id="proj-status-hint"></div>
    </div>
    <div class="field">
      <div class="field-label">${ic('calendar', 13)} באילו ימים הפרויקט אקטיבי</div>
      <div class="chips day-chips">
        ${DAY_SHORT.map((d, i) => `
          <button class="chip c-lilac ${curDays.includes(String(i)) ? 'on' : ''}" data-pday="${i}">${d}</button>`).join('')}
      </div>
      <div class="day-hint" id="proj-day-hint"></div>
    </div>
    <div class="sheet-actions">
      ${id ? `<button class="btn btn-danger" id="proj-archive" title="ארכיון">${ic('trash', 17)}</button>` : ''}
      <button class="btn btn-ghost" id="proj-cancel">ביטול</button>
      <button class="btn btn-primary" id="proj-save">${id ? 'שמירה' : 'יצירה'}</button>
    </div>`);

  let color = p.color, status = p.status;
  let days = [...curDays];
  const statusHint = () => {
    const el = $('#proj-status-hint');
    if (!el) return;
    el.textContent = ({
      active: 'המשימות מופיעות ב״עכשיו״ וב״הכל״',
      idea: 'עובר ללשונית רעיונות — המשימות נשארות בפנים ולא עולות לרשימות',
      someday: 'מתישהו / אולי',
      never: 'כבר לא יקרה — מוסתר מהרשימות',
      done: 'פרויקט שהושלם',
    })[status] || '';
  };
  const dayHint = () => {
    $('#proj-day-hint').textContent = (days.length === 0 || days.length === 7)
      ? 'בלי בחירה — הפרויקט אקטיבי בכל יום'
      : 'בשאר הימים המשימות שלו לא יופיעו ב״עכשיו״';
  };
  dayHint();
  statusHint();
  $$('#modal [data-pday]').forEach(b => b.onclick = () => {
    const d = b.dataset.pday;
    days = days.includes(d) ? days.filter(x => x !== d) : days.concat(d);
    b.classList.toggle('on', days.includes(d));
    dayHint();
  });
  $$('#modal [data-color]').forEach(b => b.onclick = () => {
    color = b.dataset.color;
    $$('#modal [data-color]').forEach(x => x.style.outline = x.dataset.color === color ? '3px solid var(--ink)' : 'none');
  });
  $$('#modal [data-pstatus]').forEach(b => b.onclick = () => {
    status = b.dataset.pstatus;
    $$('#modal [data-pstatus]').forEach(x => x.classList.toggle('on', x.dataset.pstatus === status));
    statusHint();
  });
  $('#proj-cancel').onclick = closeModal;
  $('#proj-save').onclick = async () => {
    const name = $('#proj-name').value.trim();
    if (!name) { $('#proj-name').focus(); return; }
    // כל 7 הימים = כמו בלי הגבלה, שומרים ריק כדי שלא יהיה סינון מיותר
    const fields = { name, notes: $('#proj-notes').value.trim(), color, status,
                     active_days: days.length === 7 ? '' : days.slice().sort().join(',') };
    closeModal();
    try {
      if (id) await api('project_update', { id, ...fields });
      else await api('project_create', fields);
      if (id) {
        OPEN_PROJECTS.add(id);
        if (status === 'idea') { VIEW = 'ideas'; localStorage.setItem('tasks_view', VIEW); }
        else if (VIEW === 'ideas') { VIEW = 'projects'; localStorage.setItem('tasks_view', VIEW); }
      }
      await reload();
      toast(id ? (status === 'idea' ? 'עבר לרעיונות — המשימות לא יופיעו ברשימות' : 'הפרויקט עודכן') : 'פרויקט חדש נולד!');
    } catch (e) { toast('אופס — ' + e.message); }
  };
  const arch = $('#proj-archive');
  if (arch) arch.onclick = async () => {
    closeModal();
    await api('project_delete', { id });
    await reload();
    toast('הפרויקט הועבר לארכיון');
  };
}

async function openHistoryModal() {
  openModal(`<h3>${ic('history', 20)} היסטוריית שינויים</h3><p style="color:var(--ink-soft)">טוען...</p>`);
  const { history } = await api('history&limit=80');
  const ACTIONS = { create: 'נוצרה', update: 'עודכנה', delete: 'נמחקה', complete: 'הושלמה', reopen: 'נפתחה מחדש', restore: 'שוחזרה' };
  openModal(`
    <h3>${ic('history', 20)} היסטוריית שינויים</h3>
    <p style="color:var(--ink-soft);font-size:.85rem;margin-bottom:10px">שחזור מחזיר את הפריט למצב שלפני השינוי.</p>
    ${history.map(h => `
      <div class="history-item">
        <div class="h-what">
          <div class="h-title">${esc(h.snapshot?.title || h.snapshot?.name || h.snapshot?.topic || h.snapshot?.place || '#' + h.entity_id)}</div>
          <div class="h-meta">${h.entity === 'project' ? 'פרויקט' : h.entity === 'training' ? 'הדרכה' : 'משימה'} · ${ACTIONS[h.action] || h.action} · ${timeAgo(h.at)}</div>
        </div>
        ${['update', 'delete', 'complete'].includes(h.action) ? `<button class="btn btn-ghost" data-restore="${h.id}">שחזור</button>` : ''}
      </div>`).join('') || '<p style="color:var(--ink-soft)">אין עדיין היסטוריה</p>'}
    <div class="sheet-actions"><button class="btn btn-ghost" id="hist-close" style="flex:1">סגירה</button></div>`);
  $('#hist-close').onclick = closeModal;
  $$('#modal [data-restore]').forEach(b => b.onclick = async () => {
    try {
      await api('restore', { history_id: +b.dataset.restore });
      closeModal();
      await reload();
      toast('שוחזר בהצלחה');
    } catch (e) { toast('אופס — ' + e.message); }
  });
}

async function openGcalModal() {
  openModal(`<h3>${ic('calendar', 20)} סנכרון ליומן גוגל</h3><p style="color:var(--ink-soft)">טוען...</p>`);
  let status, feedUrl;
  try {
    [status, feedUrl] = await Promise.all([api('gcal_status'), api('feed_url').then(r => r.ics_url).catch(() => null)]);
  } catch (e) {
    openModal(`<h3>${ic('calendar', 20)} סנכרון ליומן גוגל</h3><p style="color:#D8402F">צריך חיבור לרשת.</p><div class="sheet-actions"><button class="btn btn-ghost" id="g-close" style="flex:1">סגירה</button></div>`);
    $('#g-close').onclick = closeModal;
    return;
  }

  let calendarsHtml = '';
  if (status.connected && !status.calendar_id) {
    try {
      const { calendars } = await api('gcal_calendars');
      calendarsHtml = `
        <div class="gcal-box">
          <div>
            <b>איזה יומן משמש לסנכרון?</b>
            <div class="pill-row" style="margin-top:8px">
              ${calendars.map(c => `<button type="button" class="pill-toggle" data-pick-cal="${esc(c.id)}">${ic('calendar', 13)} ${esc(c.name)}</button>`).join('')}
            </div>
            <button class="btn btn-ghost" id="gcal-new-cal" style="margin-top:10px">${ic('plus', 15)} ליצור יומן חדש "הדרכות"</button>
          </div>
        </div>`;
    } catch (e) { calendarsHtml = `<p style="color:#D8402F;font-size:.85rem">שגיאה בטעינת רשימת היומנים: ${esc(e.message)}</p>`; }
  }

  const twoWaySection = !status.has_credentials ? `
    <div class="gcal-box">
      <div class="gcal-num">${ic('zap', 15)}</div>
      <div>
        <b>סנכרון דו-כיווני (עריכה משני הצדדים)</b><br>
        <span style="color:var(--ink-soft);font-size:.85rem">
          עוד לא מוגדר. צריך ליצור OAuth Client מסוג "Web application" בפרויקט Google Cloud קיים,
          עם Authorized redirect URI בדיוק כזה:
        </span>
        <div class="url-row" style="margin-top:8px">
          <input type="text" readonly dir="ltr" value="${location.origin}/tasks/api/oauth_callback.php">
          <button class="icon-btn" data-copy="${location.origin}/tasks/api/oauth_callback.php" title="העתקה">${ic('copy', 15)}</button>
        </div>
        <span style="color:var(--ink-faint);font-size:.78rem">את ה-Client ID וה-Client Secret מוסיפים ל-config.php בשרת.</span>
      </div>
    </div>`
  : !status.connected ? `
    <div class="gcal-box">
      <div class="gcal-num">${ic('zap', 15)}</div>
      <div>
        <b>סנכרון דו-כיווני (עריכה משני הצדדים)</b><br>
        <span style="color:var(--ink-soft);font-size:.85rem">שינוי ביומן גוגל יעדכן כאן, ולהפך — כולל מהנייד.</span>
        <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-primary" id="gcal-connect">${ic('calendar', 15)} להתחבר ליומן גוגל</button>
          <button class="btn btn-ghost" id="gcal-refresh-status">${ic('refresh', 15)} כבר אישרתי — לרענן</button>
        </div>
      </div>
    </div>`
  : `
    <div class="gcal-box">
      <div class="gcal-num">${ic('check', 15)}</div>
      <div style="flex:1">
        <b>סנכרון דו-כיווני מחובר</b><br>
        ${status.calendar_id ? `
          <span style="color:var(--ink-soft);font-size:.85rem">יומן: <code style="direction:ltr;display:inline-block">${esc(status.calendar_id)}</code></span><br>
          <span style="color:var(--ink-faint);font-size:.78rem">${status.last_sync ? 'סנכרון אחרון: ' + timeAgo(status.last_sync.replace('T',' ').slice(0,19)+'Z') : 'עוד לא היה סנכרון'}</span>
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary" id="gcal-sync-now">${ic('refresh', 15)} סנכרון עכשיו</button>
            <button class="btn btn-danger" id="gcal-disconnect">${ic('trash', 15)} ניתוק</button>
          </div>` : calendarsHtml}
      </div>
    </div>`;

  openModal(`
    <h3>${ic('calendar', 20)} סנכרון ליומן גוגל</h3>
    ${twoWaySection}
    <div class="sheet-divider"><span>${ic('monitor', 13)} או פשוט יותר: מנוי לקריאה בלבד</span></div>
    ${feedUrl ? `
    <div class="gcal-box">
      <div>
        <b>מנוי לצפייה</b> — כל ההדרכות מופיעות ביומן, בלי אפשרות עריכה שם.<br>
        <span style="color:var(--ink-soft);font-size:.85rem">ביומן גוגל: <b>הגדרות → הוספת יומן → מכתובת URL</b>, והדביקי את הקישור.</span>
        <div class="url-row" style="margin-top:10px">
          <input type="text" id="gcal-url" value="${esc(feedUrl)}" readonly dir="ltr">
          <button class="icon-btn" id="gcal-copy" title="העתקה">${ic('copy', 16)}</button>
        </div>
      </div>
    </div>` : ''}
    <div class="sheet-actions"><button class="btn btn-ghost" id="g-close" style="flex:1">סגירה</button></div>`);

  const reopen = () => openGcalModal();
  $$('#modal [data-copy]').forEach(b => b.onclick = () => copyText(b.dataset.copy));
  if ($('#gcal-copy')) { $('#gcal-copy').onclick = () => copyText(feedUrl); $('#gcal-url').onclick = () => $('#gcal-url').select(); }
  if ($('#gcal-connect')) $('#gcal-connect').onclick = async () => {
    try { const { auth_url } = await api('gcal_auth_url'); window.open(auth_url, '_blank', 'noopener'); }
    catch (e) { toast('אופס — ' + e.message); }
  };
  if ($('#gcal-refresh-status')) $('#gcal-refresh-status').onclick = reopen;
  if ($('#gcal-new-cal')) $('#gcal-new-cal').onclick = async () => {
    try { await api('gcal_create_calendar', { name: 'הדרכות' }); toast('נוצר יומן "הדרכות"'); reopen(); }
    catch (e) { toast('אופס — ' + e.message); }
  };
  $$('#modal [data-pick-cal]').forEach(b => b.onclick = async () => {
    try { await api('gcal_set_calendar', { calendar_id: b.dataset.pickCal }); toast('היומן נבחר, מסנכרן...'); await api('gcal_sync'); await reload(); reopen(); }
    catch (e) { toast('אופס — ' + e.message); }
  });
  if ($('#gcal-sync-now')) $('#gcal-sync-now').onclick = async () => {
    try { const r = await api('gcal_sync'); await reload(); toast(`סונכרן: ${r.created||0} חדשות, ${r.updated||0} עודכנו`); reopen(); }
    catch (e) { toast('אופס — ' + e.message); }
  };
  if ($('#gcal-disconnect')) $('#gcal-disconnect').onclick = async () => {
    try { await api('gcal_disconnect'); toast('נותק'); reopen(); }
    catch (e) { toast('אופס — ' + e.message); }
  };
  $('#g-close').onclick = closeModal;
}

function openSettingsModal() {
  openModal(`
    <h3>${ic('settings', 20)} הגדרות</h3>
    <div style="display:flex;flex-direction:column;gap:10px">
      <button class="btn btn-ghost" id="set-wins" style="justify-content:flex-start">${ic('trophy', 18)} נצחונות</button>
      <button class="btn btn-ghost" id="set-gcal" style="justify-content:flex-start">${ic('calendar', 18)} סנכרון הדרכות ליומן גוגל</button>
      <button class="btn btn-ghost" id="set-export" style="justify-content:flex-start">${ic('download', 18)} גיבוי — הורדת כל הנתונים</button>
      <button class="btn btn-ghost" id="set-history" style="justify-content:flex-start">${ic('history', 18)} היסטוריית שינויים ושחזור</button>
      <button class="btn btn-ghost" id="set-logout" style="justify-content:flex-start">${ic('logout', 18)} יציאה</button>
    </div>
    <div class="sheet-actions"><button class="btn btn-ghost" id="set-close" style="flex:1">סגירה</button></div>`);
  $('#set-close').onclick = closeModal;
  $('#set-logout').onclick = () => { closeModal(); logout(); };
  $('#set-wins').onclick = () => { closeModal(); VIEW = 'wins'; localStorage.setItem('tasks_view', VIEW); render(); };
  $('#set-history').onclick = () => { closeModal(); openHistoryModal(); };
  $('#set-gcal').onclick = () => { closeModal(); openGcalModal(); };
  $('#set-export').onclick = async () => {
    const data = await api('export');
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `tasks-backup-${todayStr()}.json`;
    a.click();
    toast('הגיבוי ירד למכשיר');
  };
}

/* ---------- טוסט ---------- */
function toast(msg) {
  const el = $('#toast');
  el.innerHTML = esc(msg);
  el.classList.remove('hidden');
  clearTimeout(TOAST_TIMER);
  TOAST_TIMER = setTimeout(() => el.classList.add('hidden'), 2600);
}

/** טוסט עם כפתורי פעולה. actions = [{label, fn}] */
function toastActions(msg, actions) {
  const el = $('#toast');
  el.innerHTML = esc(msg) + actions.map((a, i) =>
    `<button class="toast-action" data-ta="${i}">${esc(a.label)}</button>`).join('');
  el.classList.remove('hidden');
  el.querySelectorAll('[data-ta]').forEach(b => b.onclick = async () => {
    el.classList.add('hidden');
    await actions[+b.dataset.ta].fn();
  });
  clearTimeout(TOAST_TIMER);
  TOAST_TIMER = setTimeout(() => el.classList.add('hidden'), 5000);
}

function toastUndo(msg, onUndo) {
  toastActions(msg, [{ label: 'ביטול', fn: onUndo }]);
}

/* ---------- קונפטי ---------- */
const CONF_COLORS = ['#FF7B6B', '#2FBFA7', '#9B8CFF', '#5BB8F5', '#FFB25E', '#F56BA0'];
let confettiRunning = false;

function confetti(count = 80, anchor = null) {
  const canvas = $('#confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let ox = canvas.width / 2, oy = canvas.height / 2;
  if (anchor) {
    const r = anchor.getBoundingClientRect();
    ox = r.left + r.width / 2;
    oy = r.top + r.height / 2;
  }

  const parts = [];
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 4 + Math.random() * 9;
    parts.push({
      x: ox, y: oy,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 4,
      w: 5 + Math.random() * 6,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - .5) * .3,
      color: CONF_COLORS[i % CONF_COLORS.length],
      life: 60 + Math.random() * 40,
    });
  }

  let existing = window.__confParts || [];
  window.__confParts = existing.concat(parts);
  if (confettiRunning) return;
  confettiRunning = true;

  (function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const alive = [];
    for (const p of window.__confParts) {
      p.x += p.vx; p.y += p.vy;
      p.vy += .25; p.vx *= .99;
      p.rot += p.vr; p.life--;
      if (p.life > 0 && p.y < canvas.height + 20) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.min(1, p.life / 30);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.w / 2, p.w, p.w * .6);
        ctx.restore();
        alive.push(p);
      }
    }
    window.__confParts = alive;
    if (alive.length) requestAnimationFrame(frame);
    else { confettiRunning = false; ctx.clearRect(0, 0, canvas.width, canvas.height); }
  })();
}

/* ---------- אתחול ---------- */
$('#login-form').onsubmit = async e => {
  e.preventDefault();
  const pw = $('#login-password').value;
  if (!pw) return;
  const ok = await tryLogin(pw);
  $('#login-error').classList.toggle('hidden', ok);
};

$('#fab').onclick = () => openTaskSheet(null);
$('#fab').innerHTML = ic('plus', 26);
/* פוטר: קרדיט + משוב במייל. נפתח כטופס קטן ולא ישר ב-mailto, כדי שהטקסט
   יהיה מוכן ואפשר גם להעתיק אותו אם פתיחת המייל נכשלת. */
const FEEDBACK_EMAIL = 'chepti@gmail.com';
$('#footer-mark').innerHTML = ic('sparkles', 15);
$('#footer-fb-icon').innerHTML = ic('messageSquare', 15);
$('#btn-feedback').onclick = () => {
  openModal(`
    <h3>${ic('messageSquare', 20)} משוב</h3>
    <p style="color:var(--ink-soft);font-size:.88rem;margin-bottom:10px">מה עובד, מה מפריע, מה חסר?</p>
    <div class="field"><textarea id="fb-text" rows="5" placeholder="כתבי כאן..."></textarea></div>
    <div class="sheet-actions">
      <button class="btn btn-ghost" id="fb-copy">${ic('copy', 15)} העתקה</button>
      <button class="btn btn-primary" id="fb-send" style="flex:1">${ic('send', 15)} לשליחה במייל</button>
    </div>`);
  const body = () => $('#fb-text').value.trim();
  $('#fb-text').focus();
  $('#fb-copy').onclick = () => { if (body()) copyText(body()); };
  $('#fb-send').onclick = () => {
    const txt = body();
    if (!txt) { $('#fb-text').focus(); return; }
    const url = `mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent('משוב — המשימות שלי')}&body=${encodeURIComponent(txt)}`;
    window.location.href = url;
    closeModal();
    toast('נפתח מייל — אם לא, אפשר להעתיק את הטקסט');
  };
};

$('#offline-badge').onclick = openSyncModal;
// ניסיון חוזר תקופתי — קודם התור נשאר תקוע עד שהמשתמשת החליפה טאב
setInterval(() => {
  if (KEY && !$('#app').classList.contains('hidden') && pendingQueue().length) {
    flushQueue().catch(() => {});
  }
}, 60000);

$('#btn-search').innerHTML = ic('search', 19);
$('#btn-search').onclick = openSearchModal;
const btnSelect = $('#btn-select');
if (btnSelect) {
  btnSelect.innerHTML = ic('checkSquare', 19);
  btnSelect.onclick = () => { SELECT_MODE ? exitSelect() : enterSelectMode(); };
}
const bulkCompleteBtn = $('#bulk-complete');
const bulkEditBtn = $('#bulk-edit');
const bulkDropBtn = $('#bulk-drop');
const bulkCancelBtn = $('#bulk-cancel');
if (bulkCompleteBtn) { bulkCompleteBtn.innerHTML = ic('check', 16) + ' בוצע'; bulkCompleteBtn.onclick = bulkComplete; }
if (bulkEditBtn) { bulkEditBtn.innerHTML = ic('settings', 16) + ' הגדרות'; bulkEditBtn.onclick = openBulkEditModal; }
if (bulkDropBtn) { bulkDropBtn.innerHTML = ic('trash', 16); bulkDropBtn.onclick = bulkDrop; }
if (bulkCancelBtn) { bulkCancelBtn.innerHTML = ic('x', 16); bulkCancelBtn.onclick = exitSelect; }
$('#btn-history').innerHTML = ic('history', 19);
$('#btn-history').onclick = openHistoryModal;
$('#btn-settings').innerHTML = ic('settings', 19);
$('#btn-settings').onclick = openSettingsModal;

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { exitSelect(); closeSheet(); closeModal(); closeDeferPop(); }
  // Ctrl/Cmd+K או "/" פותחים חיפוש — אבל לא בזמן הקלדה בשדה
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '');
  if (((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) {
    if ($('#app').classList.contains('hidden')) return;
    e.preventDefault();
    openSearchModal();
  }
});

(async function init() {
  if (KEY) {
    try {
      await flushQueue();                    // קודם לרוקן שינויים שחיכו במכשיר
      DATA = normalizeData(await api('all'));
      saveCache();
      $('#app').classList.remove('hidden');
      render();
      return;
    } catch (e) {
      if (e.isNetwork) {
        // אין רשת — עובדים מהמטמון המקומי
        const cached = loadCache();
        if (cached) {
          OFFLINE = true;
          DATA = normalizeData(cached);
          $('#app').classList.remove('hidden');
          render();
          return;
        }
      }
      /* מפתח לא תקף — מסך כניסה */
    }
  }
  showLogin();
})();

// כשחוזרת הרשת — לסנכרן את מה שחיכה
window.addEventListener('online', () => {
  if (KEY) flushQueue().catch(() => {});
});

// רענון כשחוזרים לאפליקציה
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && KEY && !$('#app').classList.contains('hidden')) {
    flushQueue().catch(() => {}).then(() => reload().catch(() => {
      OFFLINE = true;
      updateOfflineBadge();
    }));
  }
});
