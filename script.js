
/**
 * Maharashtra District Court Clerk — Marathi Typing Test Engine
 * Supports Kruti Dev 055 ASCII encoding, Numpad Alt-codes,
 * Official 30 WPM scoring rules, jsdiff error classification,
 * localStorage history, sessionStorage result reports,
 * and a visual Kruti Dev 055 keyboard.
 */

'use strict';

// ============================================================================
// 1. BUILT-IN FALLBACK PASSAGES
// ============================================================================
const FALLBACK_PASSAGES = [
  {
    id: 'mh-court-civil-01',
    title: 'दिवाणी दावा व प्रतिज्ञापत्र कार्यपद्धती (Civil Suit & Affidavit)',
    category: 'Civil Procedure',
    wordCount: 318,
    krutiDevText:
      'egkjk"Vª ftYgk U;k;ky;krhy fnok.kh dkedktkP;k fu;ekuqlkj oknhus nk[ky dsysY;k nkO;kP;k izfrfyih izfroknhl fofgr eqnrhr ctko.ks ca/kudkjd vkgs- fnok.kh izfØ;k lafgrk 1908 P;k vkns\'k Øekad ikp fu;e ,d uqlkj U;k;ky;kdMwu leUl tkjh dsY;kuarj izfroknhus uewn rkj[ksl U;k;ky;kiq<s gtj jkgwu vkiys ys[kh dFku nk[ky dj.ks vko\';d vlrs- tj izfroknh ;ksX; dkj.kkf\'kok; xSjgtj jkfgyk rj U;k;ky; ,drQhZ lquko.kh ?ks.;kpk vkns\'k ikfjr d# \'kdrs- izR;sd vtZ o dS;fQ;r ;klkscr i{kdkjkps lR;izfrKki= tksM.ks vfuok;Z vkgs- lnj izfrKki=koj l{ke vf/kdk\u00DA;kpk fdaok uksVjhpk f\'kDdk o lgh vl.ks vko\';d vlrs- izfrKki=krhy etdwj gk i{kdkjkP;k O;fDrxr ekfgrhoj fdaok fo\'oluh; lw=kaoj vk/kkfjr vlkok- [kksVs izfrKki= nk[ky dj.ks gk Hkkjrh; naM lafgrsiq<s xaHkhj xqUgk ekuysyk vkgs- nkO;krhy ewy nLr,sot fdaok R;kaP;k izekf.kr izrh ;knhlkscr U;k;ky;kr lknj djkO;kr- nLr,sotkaP;k uksan.khlkBh lgk¸;d vf/k{kd ;kaP;kdMwu rikl.kh d#u ?ks.ks vko\';d vlrs- oknh o izfroknh ;kauh lknj dsysY;k iqjkO;kaP;k vk/kkjs U;k;ky; okniz\'u fuf\'pr djrs- R;kuarj lk{khnkjkaP;k ljiarikl.kh o myVrikl.khph izfØ;k lq# gksrs- lk{khnkjkus \'kiFksroj fnysyh lk{k U;k;ky;hu vfHkys[kkoj uksanoyh tkrs- nksUgh i{kkaP;k odhykapk vafre ;qfDrokn ,sdY;kuarj U;k;/kh\'k fu.kZ; o gqdqeukek tkjh djrkr- gqdqeukE;kph izekf.kr izr feG.;klkBh i{kdkjkus fofgr ueqU;kr vtZ o U;k;ky;hu \'kqYd Hkj.ks vko\';d vlrs- ftYgk U;k;ky;kP;k fu.kZ;kfo#/n vihy nk[ky dj.;klkBh uOo fnolkaph eqnr fnysyh vlrs- lnj eqnrhr vihy nk[ky u dsY;kl gqdqeukek ctko.khph dk;Zokgh lq# djrk ;srs- U;k;ky;hu vfHkys[k o jftLVj ;kaph fu;fer rikl.kh dj.ks gh fyfidkph izkFkfed tckcnkjh vkgs- izR;sd izdj.kkrhy rkjh[k o gqdqeukek jks[kuhlh oghr Li"Vi.ks uksanoyk xsyk ikfgts- dk;kZy;hu i=O;ogkj o uksVhlk osGsoj ikBfo.ks gs U;k;nkukP;k xfrekurslkBh vR;ar egRRokps vlrs- loZ deZpk\u00DA;kauh U;k;ky;hu f\'kLr o xksiuh;rk ikG.ks ca/kudkjd vkgs-'
  },
  {
    id: 'mh-court-criminal-02',
    title: 'फौजदारी प्रक्रिया संहिता व जामीन अर्ज (Criminal Procedure & Bail)',
    category: 'Criminal Procedure',
    wordCount: 312,
    krutiDevText:
      'QkStnkjh izfØ;k lafgrk 1973 P;k rjrqnhauqlkj iksfylkauh vVd dsysY;k vkjksihl pksohl rklkaP;k vkr toGP;k izFke oxZ U;k;naMkf/kdk\u00DA;kaP;k le{k gtj dj.ks ca/kudkjd vkgs- U;k;naMkf/kdkjh izFke iksfyl dksBMh fdaok U;k;ky;hu dksBMhpk vkns\'k ns.;kiwohZ vkjksihP;k oS|dh; rikl.khpk vgoky riklwu ikgrkr- tkehu ik= xqUgîke/;s vkjksihl tkehu feG.ks gk R;kpk dk;ns\'khj gDd vkgs- ijarq vtkehu ik= xqUgîke/;s U;k;ky; xqUgkps Lo#i iqjkO;kaph fLFkrh vkf.k vkjksih iGwu tk.;kph \'kD;rk fopkjkr ?ksÅu tkehu vtZ eatwj fdaok ukeatwj djrs- tkehu eatwj dsY;kuarj vkjksihus l{ke tkehunkj o fofgr jdesps eqpyds U;k;ky;kr lknj dj.ks vko\';d vlrs- tkehunkjkP;k ekyeRrsph dkxni=s o vksG[ki= ;kaph [kk=h fyfidkus djkoh- xqUgîkpk rikl iw.kZ >kY;kuarj iksfyl vf/kdkjh U;k;ky;kr vafre nks"kkjksii= nk[ky djrkr- nks"kkjksii=kr lkf{knkjkaps tckc iapukek o oS|dh; izek.ki=s lefo"V vlrkr- U;k;ky; vkjksihoj nks"kkjksi fuf\'pr d#u R;kl xqUgk dcwy vkgs fdaok ukgh gs fopkjrs- vkjksihus xqUgk ukdkjY;kl ljiarikl.kh lq# gksrs- ljdkjh vfHk;ksDrk fQ;kZnhP;k cktwus iqjkos lknj djrkr rj cpko i{kkps odhy lk{khnkjkaph myVrikl.kh ?ksrkr- laiw.kZ iqjkos uksanowu >kY;kuarj vkjksihpk tckc dye 313 uqlkj uksanoyk tkrks- U;k;ky;hu dkedktkr izR;sd lquko.khP;k osGh vkjksihph gtjh uksanfo.ks vko\';d vlrs- xSjgtj vkjksihfo#/n vVd okWjaV tkjh dj.;kps vkns\'k U;k;/kh\'k nsrkr- QkStnkjh izdj.kkaP;k uksanoghr xqUgk uacj iksfyl LVs\'kups uko o fudky Li"Vi.ks fygkok- dksBMhrhy vkjksihaP;k izdj.kkauk izkFkfedrk nsÅu R;kapk fudky Rofjr yko.ks gs U;k;ky;hu iz\'kklukps eq[; dRrO; vkgs-'
  },
  {
    id: 'mh-court-judgment-03',
    title: 'न्यायालयीन निकालपत्र व अभिलेख जतन (Court Judgment & Record Keeping)',
    category: 'Court Judgment',
    wordCount: 310,
    krutiDevText:
      'U;k;ky;hu fudkyi= gk U;k;nkukP;k izfØ;srhy vR;ar egRRokpk nLr,sot vkgs- izR;sd fudkyi=kr izdj.kkpk laf{kIr bfrgkl nksUgh i{kkaps eqí~s okniz\'u vkf.k R;kaojhy fu"d\"kZ ;kapk Li"V mYys[k vlkok- U;k;/kh\'kkauh fudkyi=koj lgh o rkjh[k uewn dsY;kuarj R;koj U;k;ky;kpk vf/kd`r f\'kDdk ekjyk tkrks- fudkyi=kP;k izfrfyih o ewy izr ;kaph rikl.kh \'kq#ys[kdkus dkjdykZo#u djkoh- fudky >kysyh loZ izdj.ks vfHkys[k d{kkr ikBfo.;kiwohZ R;kaph oxZokjh dj.ks ca/kudkjd vkgs- vfHkys[k d{kkP;k fu;ekauqlkj dk;eLo#ih tru djkok;kps dkxni= o fofgr eqnrhuarj u"V djkok;kps dkxni= osxGs dsys tkrkr- oxZokjh i=dkr izdj.kkpk o\"kZ o fu.kZ;kph rkjh[k vpwd uewn djkoh- i{kdkjkauk izekf.kr izrhph ekx.kh dsY;kl izfrfyih foHkkxkus Rofjr izr miyC/k d#u |koh- izfrfyih fygwu >kY;kuarj R;koj [kjh izr vlk f\'kDdk o vf/kdk\u00DA;kph lgh ?ks.ks vko\';d vlrs- U;k;ky;hu eqíseky d{kkr tgkW dsysY;k oLrw o jDde ;kaph uksan eqíseky jftLVje/;s dsyh tkrs- izdj.kkpk vafre fudky ykxY;kuarj eqísekykph foYgsokV yko.;kckcr U;k;/kh\'kkaps vkns\'k ?ks.ks vko\';d vlrs- egkjk"Vª mPp U;k;ky;kP;k funsZ\'kkuqlkj loZ ftYgk U;k;ky;kae/;s lax.kdhdj.k o bZ dksVZ iz.kkyh dk;Zjr >kyh vkgs- R;keqGs izdj.kkph ln~;fLFkrh vkf.k iq<hy rkjh[k i{kdkjkauk vkWuykbZu igkrk ;srs- fyfid deZpk\u00DA;kauh njjkstP;k dkedktkph uksan la[;k iz.kkyhe/;s v|;kor Bso.ks ca/kudkjd vkgs- vpwd Vadys[ku o osGsoj dkedkt iw.kZ dj.ks gh U;k;ky;hu lsosph [kjh vksG[k vkgs-'
  }
];

// ============================================================================
// 2. STORAGE KEYS & APPLICATION STATE
// ============================================================================
const STORAGE_KEYS = {
  CUSTOM_PASSAGES: 'mh_court_custom_passages_v1',
  HISTORY: 'mh_court_typing_history_v1',
  LAYOUT: 'mh_court_layout_pref_v1',
  FONT: 'mh_court_font_pref_v1',
  LATEST_RESULT: 'mh_court_latest_result_v1'
};

const state = {
  passages: [],
  currentPassage: null,
  referenceWords: [],
  durationSeconds: 600,
  remainingSeconds: 600,
  timerInterval: null,
  isRunning: false,
  isFinished: false,
  startTimeMs: null
};

// ============================================================================
// 2A. VISUAL KRUTI DEV 055 KEYBOARD LAYOUT
// ============================================================================
// The shifted and unshifted characters are ASCII characters rendered using
// the Kruti Dev 055 font. These are visual labels only; they do not type.
const KRUTI_KEYBOARD_ROWS = [
  [
    { key: '`', shifted: '~', normal: '`', width: 'wide' },
    { key: '1', shifted: '!', normal: '1' },
    { key: '2', shifted: '@', normal: '2' },
    { key: '3', shifted: '#', normal: '3' },
    { key: '4', shifted: '$', normal: '4' },
    { key: '5', shifted: '%', normal: '5' },
    { key: '6', shifted: '^', normal: '6' },
    { key: '7', shifted: '&', normal: '7' },
    { key: '8', shifted: '*', normal: '8' },
    { key: '9', shifted: '(', normal: '9' },
    { key: '0', shifted: ')', normal: '0' },
    { key: '-', shifted: '_', normal: '-' },
    { key: '=', shifted: '+', normal: '=' },
    { special: 'Backspace', width: 'extra-wide' }
  ],
  [
    { special: 'Tab', width: 'wide' },
    { key: 'Q', shifted: 'Q', normal: 'q' },
    { key: 'W', shifted: 'W', normal: 'w' },
    { key: 'E', shifted: 'E', normal: 'e' },
    { key: 'R', shifted: 'R', normal: 'r' },
    { key: 'T', shifted: 'T', normal: 't' },
    { key: 'Y', shifted: 'Y', normal: 'y' },
    { key: 'U', shifted: 'U', normal: 'u' },
    { key: 'I', shifted: 'I', normal: 'i' },
    { key: 'O', shifted: 'O', normal: 'o' },
    { key: 'P', shifted: 'P', normal: 'p' },
    { key: '[', shifted: '{', normal: '[' },
    { key: ']', shifted: '}', normal: ']' },
    { key: '\\', shifted: '|', normal: '\\', width: 'wide' }
  ],
  [
    { special: 'Caps Lock', width: 'extra-wide' },
    { key: 'A', shifted: 'A', normal: 'a' },
    { key: 'S', shifted: 'S', normal: 's' },
    { key: 'D', shifted: 'D', normal: 'd' },
    { key: 'F', shifted: 'F', normal: 'f' },
    { key: 'G', shifted: 'G', normal: 'g' },
    { key: 'H', shifted: 'H', normal: 'h' },
    { key: 'J', shifted: 'J', normal: 'j' },
    { key: 'K', shifted: 'K', normal: 'k' },
    { key: 'L', shifted: 'L', normal: 'l' },
    { key: ';', shifted: ':', normal: ';' },
    { key: "'", shifted: '"', normal: "'" },
    { special: 'Enter', width: 'extra-wide' }
  ],
  [
    { special: 'Shift', width: 'extra-wide' },
    { key: 'Z', shifted: 'Z', normal: 'z' },
    { key: 'X', shifted: 'X', normal: 'x' },
    { key: 'C', shifted: 'C', normal: 'c' },
    { key: 'V', shifted: 'V', normal: 'v' },
    { key: 'B', shifted: 'B', normal: 'b' },
    { key: 'N', shifted: 'N', normal: 'n' },
    { key: 'M', shifted: 'M', normal: 'm' },
    { key: ',', shifted: '<', normal: ',' },
    { key: '.', shifted: '>', normal: '.' },
    { key: '/', shifted: '?', normal: '/' },
    { special: 'Shift', width: 'extra-wide' }
  ],
  [
    { special: 'Ctrl', width: 'wide' },
    { special: 'Fn' },
    { special: 'Windows' },
    { special: 'Alt', width: 'wide' },
    { special: 'Space', width: 'space' },
    { special: 'Alt', width: 'wide' },
    { special: 'Ctrl', width: 'wide' }
  ]
];

// ============================================================================
// 3. DOM ELEMENT REFERENCES
// ============================================================================
const els = {
  fontSelector: document.getElementById('fontSelector'),
  numlockBadge: document.getElementById('numlockBadge'),
  numlockText: document.getElementById('numlockText'),
  passageSelect: document.getElementById('passageSelect'),
  durationSelect: document.getElementById('durationSelect'),
  modeSelect: document.getElementById('modeSelect'),
  backspaceSelect: document.getElementById('backspaceSelect'),
  layoutTopBottomBtn: document.getElementById('layoutTopBottomBtn'),
  layoutSideBySideBtn: document.getElementById('layoutSideBySideBtn'),
  workspaceContainer: document.getElementById('workspaceContainer'),
  passageTitleDisplay: document.getElementById('passageTitleDisplay'),
  passageCategoryDisplay: document.getElementById('passageCategoryDisplay'),
  passageDisplay: document.getElementById('passageDisplay'),
  typingInput: document.getElementById('typingInput'),
  timerBox: document.getElementById('timerBox'),
  timerDisplay: document.getElementById('timerDisplay'),
  liveWordCount: document.getElementById('liveWordCount'),
  liveKeystrokes: document.getElementById('liveKeystrokes'),
  testStatusText: document.getElementById('testStatusText'),
  resetTestBtn: document.getElementById('resetTestBtn'),
  submitTestBtn: document.getElementById('submitTestBtn'),
  historyTableBody: document.getElementById('historyTableBody'),
  clearHistoryBtn: document.getElementById('clearHistoryBtn'),

  // Kruti Dev Keyboard Modal
  krutiKeyboardModal: document.getElementById('krutiKeyboardModal'),
  openKrutiKeyboardBtn: document.getElementById('openKrutiKeyboardBtn'),
  closeKrutiKeyboardBtn: document.getElementById('closeKrutiKeyboardBtn'),

  // Cheat Sheet Modal
  cheatSheetModal: document.getElementById('cheatSheetModal'),
  openCheatSheetBtn: document.getElementById('openCheatSheetBtn'),
  closeCheatSheetBtn: document.getElementById('closeCheatSheetBtn'),

  // Custom Passage Modal
  customPassageModal: document.getElementById('customPassageModal'),
  openCustomPassageBtn: document.getElementById('openCustomPassageBtn'),
  closeCustomPassageBtn: document.getElementById('closeCustomPassageBtn'),
  cancelCustomPassageBtn: document.getElementById('cancelCustomPassageBtn'),
  customPassageForm: document.getElementById('customPassageForm'),
  customTitle: document.getElementById('customTitle'),
  customCategory: document.getElementById('customCategory'),
  customText: document.getElementById('customText')
};

// ============================================================================
// 4. INITIALIZATION & PASSAGE LOADING
// ============================================================================
document.addEventListener('DOMContentLoaded', async () => {
  restoreUserPreferences();
  await loadAllPassages();
  renderHistoryTable();
  renderLiveGlyphMap();
  bindEvents();
});

function restoreUserPreferences() {
  const savedFont = localStorage.getItem(STORAGE_KEYS.FONT) || 'KrutiDev055';

  if (els.fontSelector) {
    els.fontSelector.value = savedFont;
  }

  applyKrutiFont(savedFont);

  const savedLayout = localStorage.getItem(STORAGE_KEYS.LAYOUT) || 'top-bottom';
  applyLayoutMode(savedLayout);
}

function applyKrutiFont(fontName) {
  document.documentElement.style.setProperty(
    '--active-kruti-font',
    `'${fontName}', sans-serif`
  );

  localStorage.setItem(STORAGE_KEYS.FONT, fontName);
}

function applyLayoutMode(layout) {
  if (!els.workspaceContainer) return;

  if (layout === 'side-by-side') {
    els.workspaceContainer.classList.remove('layout-top-bottom');
    els.workspaceContainer.classList.add('layout-side-by-side');

    els.layoutSideBySideBtn.classList.add('active');
    els.layoutTopBottomBtn.classList.remove('active');
  } else {
    els.workspaceContainer.classList.remove('layout-side-by-side');
    els.workspaceContainer.classList.add('layout-top-bottom');

    els.layoutTopBottomBtn.classList.add('active');
    els.layoutSideBySideBtn.classList.remove('active');
  }

  localStorage.setItem(STORAGE_KEYS.LAYOUT, layout);
}

async function loadAllPassages() {
  let basePassages = [];

  try {
    const response = await fetch('./passages.json', { cache: 'no-store' });

    if (!response.ok) {
      throw new Error('HTTP error loading passages.json');
    }

    basePassages = await response.json();

    if (!Array.isArray(basePassages)) {
      throw new Error('Invalid passages.json format');
    }
  } catch (err) {
    // Fallback when opened directly via file:// or passages.json is unavailable.
    basePassages = FALLBACK_PASSAGES;
  }

  const customPassages = getCustomPassagesFromStorage();

  state.passages = [...basePassages, ...customPassages];

  populatePassageDropdown();

  if (state.passages.length > 0) {
    selectPassage(state.passages[0].id);
  } else {
    els.testStatusText.textContent = 'No passages are available.';
    els.typingInput.disabled = true;
  }
}

function getCustomPassagesFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_PASSAGES);
    const parsed = raw ? JSON.parse(raw) : [];

    return Array.isArray(parsed)
      ? parsed.filter(
          (item) =>
            item &&
            typeof item.id === 'string' &&
            typeof item.title === 'string' &&
            typeof item.category === 'string' &&
            typeof item.krutiDevText === 'string'
        )
      : [];
  } catch {
    return [];
  }
}

function populatePassageDropdown() {
  els.passageSelect.innerHTML = '';

  state.passages.forEach((p, idx) => {
    const opt = document.createElement('option');

    opt.value = p.id;

    const tag = p.isCustom ? '[Custom] ' : '';

    opt.textContent = `${idx + 1}. ${tag}${p.title} (${p.wordCount} words)`;

    els.passageSelect.appendChild(opt);
  });
}

function selectPassage(passageId) {
  const found =
    state.passages.find((p) => p.id === passageId) || state.passages[0];

  if (!found) return;

  state.currentPassage = found;

  els.passageSelect.value = found.id;
  els.passageTitleDisplay.textContent = found.title;
  els.passageCategoryDisplay.textContent = found.category;

  resetTestState();
}

// ============================================================================
// 5. SANITIZATION & REFERENCE WORD RENDERING
// ============================================================================
/**
 * Preserves Kruti Dev ASCII and Windows-1252 Alt-code characters.
 * Normalizes line breaks, tabs, repeated spaces, and leading/trailing spaces.
 */
function sanitizeText(raw) {
  return String(raw ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/ {2,}/g, ' ')
    .trim();
}

function renderReferencePassage() {
  const cleanPassage = sanitizeText(state.currentPassage.krutiDevText);

  state.referenceWords = cleanPassage
    ? cleanPassage.split(' ')
    : [];

  els.passageDisplay.innerHTML = '';

  const fragment = document.createDocumentFragment();

  state.referenceWords.forEach((word, index) => {
    const span = document.createElement('span');

    span.className = 'word-token';
    span.dataset.index = index;
    span.textContent = word;

    if (index === 0) {
      span.classList.add('active-word');
    }

    fragment.appendChild(span);
    fragment.appendChild(document.createTextNode(' '));
  });

  els.passageDisplay.appendChild(fragment);
  els.passageDisplay.scrollTop = 0;

  els.liveWordCount.textContent = `0 / ${state.referenceWords.length}`;
}

// ============================================================================
// 6. TYPING ENGINE, SAFEGUARDS & AUTO-SCROLL
// ============================================================================
function resetTestState() {
  clearInterval(state.timerInterval);

  state.timerInterval = null;
  state.isRunning = false;
  state.isFinished = false;
  state.startTimeMs = null;

  // A new or reset attempt must not accidentally reuse the previous report.
  try {
    sessionStorage.removeItem(STORAGE_KEYS.LATEST_RESULT);
  } catch {
    // The typing test can still operate if sessionStorage is unavailable.
  }

  state.durationSeconds = parseInt(els.durationSelect.value, 10) || 600;
  state.remainingSeconds = state.durationSeconds;

  els.timerDisplay.textContent = formatTime(state.remainingSeconds);
  els.timerBox.classList.remove('timer-warning');
  els.testStatusText.textContent = 'Start typing to begin';
  els.liveKeystrokes.textContent = '0';

  els.typingInput.value = '';
  els.typingInput.disabled = false;

  renderReferencePassage();

  els.typingInput.focus();
}

function startCountdownTimer() {
  if (state.isRunning || state.isFinished) return;

  state.isRunning = true;
  state.startTimeMs = Date.now();

  els.testStatusText.textContent = 'Test in progress...';

  state.timerInterval = setInterval(() => {
    state.remainingSeconds -= 1;

    els.timerDisplay.textContent = formatTime(
      Math.max(0, state.remainingSeconds)
    );

    if (state.remainingSeconds <= 30) {
      els.timerBox.classList.add('timer-warning');
    }

    if (state.remainingSeconds <= 0) {
      finishTest(true);
    }
  }, 1000);
}

function formatTime(totalSec) {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;

  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function updateNumLockBadge(e) {
  if (!e || typeof e.getModifierState !== 'function') return;

  const isNumLockOn = e.getModifierState('NumLock');

  els.numlockBadge.classList.remove('numlock-on', 'numlock-off');

  if (isNumLockOn) {
    els.numlockBadge.classList.add('numlock-on');
    els.numlockText.textContent = 'NumLock: ON';
  } else {
    els.numlockBadge.classList.add('numlock-off');
    els.numlockText.textContent = 'NumLock: OFF (Alt-Codes Disabled)';
  }
}

function handleTypingKeydown(e) {
  updateNumLockBadge(e);

  if (state.isFinished) {
    e.preventDefault();
    return;
  }

  // Block Tab, Enter, Cut, Copy, Paste, Undo.
  if (e.key === 'Tab' || e.key === 'Enter') {
    e.preventDefault();
    return;
  }

  if (
    (e.ctrlKey || e.metaKey) &&
    ['v', 'c', 'x', 'z', 'y', 'a'].includes(e.key.toLowerCase())
  ) {
    e.preventDefault();
    return;
  }

  // Block arrow keys and Home/End so typing proceeds sequentially.
  if (
    ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(
      e.key
    )
  ) {
    e.preventDefault();
    return;
  }

  // Enforce Backspace rules.
  if (e.key === 'Backspace') {
    const rule = els.backspaceSelect.value;

    if (rule === 'disabled') {
      e.preventDefault();
      return;
    }

    if (rule === 'current-word') {
      const val = els.typingInput.value;

      // If the last character is a space, the previous word is locked.
      if (val.endsWith(' ')) {
        e.preventDefault();
        return;
      }
    }
  }

  // Start timer on the first printable key or Alt-code Numpad press.
  if (
    !state.isRunning &&
    e.key !== 'Shift' &&
    e.key !== 'Control' &&
    e.key !== 'Alt' &&
    e.key !== 'NumLock'
  ) {
    startCountdownTimer();
  }
}

function handleTypingInput() {
  if (state.isFinished) return;

  // Strip accidental newlines if injected by OS/IME.
  if (
    els.typingInput.value.includes('\n') ||
    els.typingInput.value.includes('\r')
  ) {
    els.typingInput.value = els.typingInput.value.replace(/[\r\n]+/g, ' ');
  }

  const rawValue = els.typingInput.value;

  els.liveKeystrokes.textContent = rawValue.length;

  const isPracticeMode = els.modeSelect.value === 'practice';
  const endsWithSpace = rawValue.endsWith(' ');
  const trimmed = rawValue.trim();

  const typedWords = trimmed.length > 0
    ? trimmed.split(/\s+/)
    : [];

  // Active word index advances as soon as the candidate presses Space.
  const activeIdx = endsWithSpace
    ? typedWords.length
    : Math.max(0, typedWords.length - 1);

  const completedCount = endsWithSpace
    ? typedWords.length
    : Math.max(0, typedWords.length - 1);

  els.liveWordCount.textContent =
    `${Math.min(typedWords.length, state.referenceWords.length)} / ${state.referenceWords.length}`;

  const wordSpans = els.passageDisplay.querySelectorAll('.word-token');

  wordSpans.forEach((span, idx) => {
    span.classList.remove(
      'active-word',
      'correct-word',
      'incorrect-word'
    );

    if (idx === activeIdx) {
      span.classList.add('active-word');
      scrollActiveWordIntoView(span);
    }

    if (isPracticeMode && idx < completedCount) {
      const expected = state.referenceWords[idx];
      const actual = typedWords[idx];

      if (actual === expected) {
        span.classList.add('correct-word');
      } else {
        span.classList.add('incorrect-word');
      }
    }
  });

  // Auto-submit if the entire passage has been typed.
  if (
    endsWithSpace &&
    typedWords.length >= state.referenceWords.length &&
    state.referenceWords.length > 0
  ) {
    finishTest(false);
  }
}

function scrollActiveWordIntoView(activeSpan) {
  const container = els.passageDisplay;

  const spanTop = activeSpan.offsetTop - container.offsetTop;

  const targetScroll =
    spanTop -
    container.clientHeight / 2 +
    activeSpan.offsetHeight / 2;

  container.scrollTo({
    top: Math.max(0, targetScroll),
    behavior: 'smooth'
  });
}

// ============================================================================
// 7. RESULT GENERATION & EXISTING SCORING FORMULAS
// ============================================================================
function finishTest(isTimeUp = false) {
  if (state.isFinished) return;

  clearInterval(state.timerInterval);

  state.timerInterval = null;
  state.isRunning = false;
  state.isFinished = true;

  els.typingInput.disabled = true;

  els.testStatusText.textContent = isTimeUp
    ? 'Time Expired — Evaluated'
    : 'Submitted — Evaluated';

  const elapsedSeconds = isTimeUp
    ? state.durationSeconds
    : Math.max(1, state.durationSeconds - state.remainingSeconds);

  const elapsedMinutes = elapsedSeconds / 60;

  const rawTypedText = els.typingInput.value;
  const totalKeystrokes = rawTypedText.length;

  const cleanTypedText = sanitizeText(rawTypedText);

  const typedWords = cleanTypedText.length > 0
    ? cleanTypedText.split(' ')
    : [];

  /*
   * Existing Untyped-Tail Cutoff:
   * The scoring comparison remains limited to the reference words up to
   * the number of words typed. This preserves your existing scoring logic.
   */
  const cutoffLength = Math.min(
    state.referenceWords.length,
    typedWords.length
  );

  const slicedReferenceWords = state.referenceWords.slice(
    0,
    cutoffLength
  );

  const slicedRefText = slicedReferenceWords.join(' ');

  const evaluation = evaluateWithJsDiff(
    slicedRefText,
    cleanTypedText,
    typedWords.length
  );

  // Existing Maharashtra District Court WPM formulas.
  const grossWpm = (totalKeystrokes / 5) / elapsedMinutes;

  const totalPenalty =
    evaluation.fullMistakes * 1.0 +
    evaluation.halfMistakes * 0.5;

  const netWpm = Math.max(
    0,
    grossWpm - totalPenalty / elapsedMinutes
  );

  const totalTypedWords = Math.max(1, typedWords.length);

  const rawAccuracy =
    ((totalTypedWords - totalPenalty) / totalTypedWords) * 100;

  const accuracyPct = Math.max(
    0,
    Math.min(100, rawAccuracy)
  );

  const errorPct = 100 - accuracyPct;

  // Existing qualifying criteria: Net WPM >= 30 AND Error % <= 5%.
  const isPass =
    netWpm >= 30 &&
    errorPct <= 5 &&
    typedWords.length > 0;

  const referenceText = sanitizeText(
    state.currentPassage.krutiDevText
  );

  const resultSummary = {
    version: 1,

    savedAt: new Date().toISOString(),

    date: new Date().toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }),

    passageTitle: state.currentPassage.title,
    passageCategory: state.currentPassage.category,

    mode: els.modeSelect.value === 'exam'
      ? 'Exam'
      : 'Practice',

    durationLabel: `${Math.round(state.durationSeconds / 60)}m`,
    durationSeconds: state.durationSeconds,
    elapsedSeconds,

    grossWpm: Number(grossWpm.toFixed(2)),
    netWpm: Number(netWpm.toFixed(2)),
    accuracyPct: Number(accuracyPct.toFixed(2)),
    errorPct: Number(errorPct.toFixed(2)),

    totalKeystrokes,

    fullMistakes: evaluation.fullMistakes,
    halfMistakes: evaluation.halfMistakes,

    isPass,

    // Complete text for the separate report page.
    givenText: referenceText,
    typedText: rawTypedText,

    // Existing evaluated comparison, preserving the original scoring scope.
    diffHtml: evaluation.diffHtml,

    // Additional information explaining the comparison scope.
    comparedWordCount: cutoffLength,
    referenceWordCount: state.referenceWords.length,
    typedWordCount: typedWords.length
  };

  // Save the compact attempt in permanent localStorage history.
  saveHistoryAttempt(resultSummary);
  renderHistoryTable();

  // Transfer the complete report data to result.html using sessionStorage.
  openResultReport(resultSummary);
}

/**
 * Saves the complete report in the current tab's sessionStorage,
 * then navigates to result.html.
 */
function openResultReport(resultSummary) {
  try {
    sessionStorage.setItem(
      STORAGE_KEYS.LATEST_RESULT,
      JSON.stringify(resultSummary)
    );

    // Navigate only after sessionStorage confirms the save succeeded.
    window.location.assign('./result.html');
  } catch (error) {
    console.error('Unable to save the test report:', error);

    els.testStatusText.textContent =
      'Test evaluated, but the report could not be saved. Please check browser storage and refresh the page.';

    alert(
      'Your test has been evaluated and saved in history, but the complete report could not be opened because browser session storage is unavailable or full.'
    );
  }
}

// ============================================================================
// 8. JSDIFF ERROR CLASSIFICATION
// ============================================================================
/**
 * Classifies mismatches using jsdiff (Diff.diffWords):
 *
 * Full Mistakes (1.0):
 * - Omitted words
 * - Extra/added words
 * - Misspelled words
 *
 * Half Mistakes (0.5):
 * - Punctuation-only differences
 * - Spacing mistakes
 */
function evaluateWithJsDiff(expectedText, typedText, typedWordCount) {
  if (typedWordCount === 0) {
    return {
      fullMistakes: 0,
      halfMistakes: 0,
      diffHtml:
        '<span class="diff-omitted">No text was typed during this session.</span>'
    };
  }

  if (typeof Diff === 'undefined') {
    return fallbackWordDiff(
      expectedText ? expectedText.split(' ') : [],
      typedText ? typedText.split(' ') : []
    );
  }

  const diffParts = Diff.diffWords(expectedText, typedText);

  let fullMistakes = 0;
  let halfMistakes = 0;

  const htmlParts = [];

  for (let i = 0; i < diffParts.length; i++) {
    const part = diffParts[i];

    if (
      part.removed &&
      i + 1 < diffParts.length &&
      diffParts[i + 1].added
    ) {
      const nextPart = diffParts[i + 1];

      const expectedTokens = part.value.trim()
        ? part.value.trim().split(/\s+/)
        : [];

      const typedTokens = nextPart.value.trim()
        ? nextPart.value.trim().split(/\s+/)
        : [];

      const maxLen = Math.max(
        expectedTokens.length,
        typedTokens.length
      );

      for (let k = 0; k < maxLen; k++) {
        const expW = expectedTokens[k];
        const typW = typedTokens[k];

        if (expW && typW) {
          if (isPunctuationOnlyDiff(expW, typW)) {
            halfMistakes += 1;
          } else {
            fullMistakes += 1;
          }

          htmlParts.push(
            `<span class="diff-mismatch" title="Mistake"><span class="diff-typed-bad">${escapeHtml(typW)}</span><span class="diff-arrow">&rarr;</span><span class="diff-expected-good">${escapeHtml(expW)}</span></span>`
          );
        } else if (expW && !typW) {
          fullMistakes += 1;

          htmlParts.push(
            `<span class="diff-omitted" title="Omitted Word">${escapeHtml(expW)}</span>`
          );
        } else if (!expW && typW) {
          fullMistakes += 1;

          htmlParts.push(
            `<span class="diff-extra" title="Extra Word">${escapeHtml(typW)}</span>`
          );
        }
      }

      i++;
    } else if (part.removed) {
      const tokens = part.value.trim()
        ? part.value.trim().split(/\s+/)
        : [];

      if (tokens.length === 0) {
        halfMistakes += 1;
      } else {
        tokens.forEach((w) => {
          fullMistakes += 1;

          htmlParts.push(
            `<span class="diff-omitted" title="Omitted Word">${escapeHtml(w)}</span>`
          );
        });
      }
    } else if (part.added) {
      const tokens = part.value.trim()
        ? part.value.trim().split(/\s+/)
        : [];

      if (tokens.length === 0) {
        halfMistakes += 1;
      } else {
        tokens.forEach((w) => {
          fullMistakes += 1;

          htmlParts.push(
            `<span class="diff-extra" title="Extra Word">${escapeHtml(w)}</span>`
          );
        });
      }
    } else {
      const tokens = part.value.trim()
        ? part.value.trim().split(/\s+/)
        : [];

      tokens.forEach((w) => {
        htmlParts.push(
          `<span class="diff-correct">${escapeHtml(w)}</span>`
        );
      });
    }
  }

  return {
    fullMistakes,
    halfMistakes,
    diffHtml: htmlParts.join(' ')
  };
}

/**
 * Checks whether two words differ ONLY in punctuation marks.
 */
function isPunctuationOnlyDiff(expectedWord, typedWord) {
  const punctRegex = /[\]\-\\%!.,;:'"()\u00BC\u00BD]/g;

  const strippedExp = expectedWord.replace(punctRegex, '');
  const strippedTyp = typedWord.replace(punctRegex, '');

  return (
    strippedExp.length > 0 &&
    strippedExp === strippedTyp
  );
}

function fallbackWordDiff(expWords, typWords) {
  let fullMistakes = 0;
  let halfMistakes = 0;

  const htmlParts = [];

  const len = Math.max(expWords.length, typWords.length);

  for (let i = 0; i < len; i++) {
    const e = expWords[i];
    const t = typWords[i];

    if (e === t) {
      htmlParts.push(
        `<span class="diff-correct">${escapeHtml(e)}</span>`
      );
    } else if (e && t) {
      if (isPunctuationOnlyDiff(e, t)) {
        halfMistakes += 1;
      } else {
        fullMistakes += 1;
      }

      htmlParts.push(
        `<span class="diff-mismatch"><span class="diff-typed-bad">${escapeHtml(t)}</span><span class="diff-arrow">&rarr;</span><span class="diff-expected-good">${escapeHtml(e)}</span></span>`
      );
    } else if (e) {
      fullMistakes += 1;

      htmlParts.push(
        `<span class="diff-omitted">${escapeHtml(e)}</span>`
      );
    } else if (t) {
      fullMistakes += 1;

      htmlParts.push(
        `<span class="diff-extra">${escapeHtml(t)}</span>`
      );
    }
  }

  return {
    fullMistakes,
    halfMistakes,
    diffHtml: htmlParts.join(' ')
  };
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ============================================================================
// 9. LOCALSTORAGE HISTORY (LAST 15 ATTEMPTS)
// ============================================================================
function saveHistoryAttempt(record) {
  const history = getHistoryFromStorage();

  const compactRecord = {
    date: record.date,
    passageTitle: record.passageTitle,
    mode: record.mode,
    durationLabel: record.durationLabel,
    grossWpm: record.grossWpm,
    netWpm: record.netWpm,
    accuracyPct: record.accuracyPct,
    fullMistakes: record.fullMistakes,
    halfMistakes: record.halfMistakes,
    isPass: record.isPass
  };

  history.unshift(compactRecord);

  const trimmed = history.slice(0, 15);

  try {
    localStorage.setItem(
      STORAGE_KEYS.HISTORY,
      JSON.stringify(trimmed)
    );
  } catch (error) {
    console.error('Unable to save typing history:', error);
  }
}

function getHistoryFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);

    if (!raw) return [];

    const parsed = JSON.parse(raw);

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function renderHistoryTable() {
  const history = getHistoryFromStorage();

  if (history.length === 0) {
    els.historyTableBody.innerHTML =
      '<tr><td colspan="9" class="empty-row">No tests completed yet. Complete a test to record your progress.</td></tr>';

    return;
  }

  els.historyTableBody.innerHTML = history
    .map((item) => {
      const grossWpm = Number(item.grossWpm);
      const netWpm = Number(item.netWpm);
      const accuracyPct = Number(item.accuracyPct);
      const fullMistakes = Number(item.fullMistakes);
      const halfMistakes = Number(item.halfMistakes);

      const safeGrossWpm = Number.isFinite(grossWpm)
        ? grossWpm.toFixed(1)
        : '0.0';

      const safeNetWpm = Number.isFinite(netWpm)
        ? netWpm.toFixed(1)
        : '0.0';

      const safeAccuracy = Number.isFinite(accuracyPct)
        ? accuracyPct.toFixed(1)
        : '0.0';

      const safeFullMistakes = Number.isFinite(fullMistakes)
        ? fullMistakes
        : 0;

      const safeHalfMistakes = Number.isFinite(halfMistakes)
        ? halfMistakes
        : 0;

      const passed = item.isPass === true;

      return `
        <tr>
          <td>${escapeHtml(item.date)}</td>
          <td>${escapeHtml(item.passageTitle)}</td>
          <td>${escapeHtml(item.mode)}</td>
          <td>${escapeHtml(item.durationLabel)}</td>
          <td>${safeGrossWpm}</td>
          <td><strong>${safeNetWpm}</strong></td>
          <td>${safeAccuracy}%</td>
          <td>${safeFullMistakes}F / ${safeHalfMistakes}H</td>
          <td>
            <span class="${passed ? 'badge-pass' : 'badge-fail'}">
              ${passed ? 'PASS' : 'FAIL'}
            </span>
          </td>
        </tr>
      `;
    })
    .join('');
}

// ============================================================================
// 10. EVENT LISTENERS & BROWSER SAFEGUARDS
// ============================================================================
function bindEvents() {
  // Font switcher.
  if (els.fontSelector) {
    els.fontSelector.addEventListener('change', (e) => {
      applyKrutiFont(e.target.value);
      renderLiveGlyphMap();
    });
  }

  // Layout switcher.
  els.layoutTopBottomBtn.addEventListener('click', () => {
    applyLayoutMode('top-bottom');
  });

  els.layoutSideBySideBtn.addEventListener('click', () => {
    applyLayoutMode('side-by-side');
  });

  // Passage and duration changes.
  els.passageSelect.addEventListener('change', (e) => {
    selectPassage(e.target.value);
  });

  els.durationSelect.addEventListener('change', resetTestState);

  els.modeSelect.addEventListener('change', handleTypingInput);

  // Reset and submit buttons.
  els.resetTestBtn.addEventListener('click', resetTestState);

  els.submitTestBtn.addEventListener('click', () => {
    finishTest(false);
  });

  // Typing input events and strict browser safeguards.
  els.typingInput.addEventListener('keydown', handleTypingKeydown);
  els.typingInput.addEventListener('keyup', updateNumLockBadge);
  els.typingInput.addEventListener('input', handleTypingInput);

  // Block copy, paste, cut, right-click context menu, and drop.
  ['paste', 'copy', 'cut', 'contextmenu', 'drop'].forEach((evtName) => {
    els.typingInput.addEventListener(evtName, (e) => {
      e.preventDefault();
    });
  });

  // Prevent mouse cursor repositioning inside the textarea.
  els.typingInput.addEventListener('mouseup', () => {
    const endPos = els.typingInput.value.length;

    els.typingInput.setSelectionRange(endPos, endPos);
  });

  els.typingInput.addEventListener('focus', () => {
    const endPos = els.typingInput.value.length;

    els.typingInput.setSelectionRange(endPos, endPos);
  });

  // Global NumLock detection.
  window.addEventListener('keydown', updateNumLockBadge);

  // --------------------------------------------------------------------------
  // Kruti Dev Keyboard Modal.
  // Opens only when the user clicks the Kruti Dev Keyboard button.
  // --------------------------------------------------------------------------
  if (els.openKrutiKeyboardBtn && els.krutiKeyboardModal) {
    els.openKrutiKeyboardBtn.addEventListener('click', () => {
      renderKrutiKeyboard();
      els.krutiKeyboardModal.hidden = false;
    });
  }

  if (els.closeKrutiKeyboardBtn && els.krutiKeyboardModal) {
    els.closeKrutiKeyboardBtn.addEventListener('click', () => {
      els.krutiKeyboardModal.hidden = true;
    });
  }

  // --------------------------------------------------------------------------
  // Alt-Code Cheat Sheet Modal.
  // Populate both tables before opening the modal.
  // --------------------------------------------------------------------------
  if (els.openCheatSheetBtn && els.cheatSheetModal) {
    els.openCheatSheetBtn.addEventListener('click', () => {
      renderAltCodeTables();
      els.cheatSheetModal.hidden = false;
    });
  }

  if (els.closeCheatSheetBtn && els.cheatSheetModal) {
    els.closeCheatSheetBtn.addEventListener('click', () => {
      els.cheatSheetModal.hidden = true;
    });
  }

  // Custom passage modal.
  els.openCustomPassageBtn.addEventListener('click', () => {
    els.customPassageModal.hidden = false;
    els.customTitle.focus();
  });

  const closeCustomModal = () => {
    els.customPassageModal.hidden = true;
    els.customPassageForm.reset();
  };

  els.closeCustomPassageBtn.addEventListener(
    'click',
    closeCustomModal
  );

  els.cancelCustomPassageBtn.addEventListener(
    'click',
    closeCustomModal
  );

  els.customPassageForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = els.customTitle.value.trim();
    const category = els.customCategory.value;
    const rawKruti = sanitizeText(els.customText.value);

    if (!title || !rawKruti) return;

    const newPassage = {
      id: `custom-${Date.now()}`,
      title,
      category,
      wordCount: rawKruti.split(' ').length,
      krutiDevText: rawKruti,
      isCustom: true
    };

    const existingCustom = getCustomPassagesFromStorage();

    existingCustom.push(newPassage);

    try {
      localStorage.setItem(
        STORAGE_KEYS.CUSTOM_PASSAGES,
        JSON.stringify(existingCustom)
      );
    } catch (error) {
      console.error('Unable to save custom passage:', error);

      alert(
        'The custom passage could not be saved. Please check browser storage.'
      );

      return;
    }

    state.passages.push(newPassage);

    populatePassageDropdown();
    selectPassage(newPassage.id);

    closeCustomModal();
  });

  // Clear history.
  els.clearHistoryBtn.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
    renderHistoryTable();
  });
}

// ============================================================================
// 11. VISUAL KRUTI DEV 055 KEYBOARD RENDERING
// ============================================================================
function renderKrutiKeyboard() {
  const modal = els.krutiKeyboardModal;

  if (!modal) return;

  // Prefer the dedicated container from index.html.
  let container = document.getElementById('krutiKeyboardContainer');

  // If the dedicated container is absent, create one inside the modal.
  if (!container) {
    const modalContent =
      modal.querySelector('.modal-content') || modal;

    container = document.createElement('div');
    container.id = 'krutiKeyboardContainer';
    container.className = 'kruti-keyboard-container';

    modalContent.appendChild(container);
  }

  // Rebuild the keyboard each time it opens.
  container.innerHTML = '';
  container.style.fontFamily = 'var(--active-kruti-font), sans-serif';

  const keyboard = document.createElement('div');
  keyboard.className = 'kruti-keyboard';

  KRUTI_KEYBOARD_ROWS.forEach((rowData) => {
    const row = document.createElement('div');
    row.className = 'kruti-keyboard-row';

    rowData.forEach((keyData) => {
      const keyElement = document.createElement('div');

      if (keyData.special) {
        keyElement.className = 'kruti-key kruti-key-special';

        if (keyData.width) {
          keyElement.classList.add(`kruti-key-${keyData.width}`);
        }

        const specialLabel = document.createElement('span');
        specialLabel.className = 'kruti-key-special-label';
        specialLabel.textContent = keyData.special;

        keyElement.appendChild(specialLabel);
      } else {
        keyElement.className = 'kruti-key kruti-key-character';

        if (keyData.width) {
          keyElement.classList.add(`kruti-key-${keyData.width}`);
        }

        const shiftedGlyph = document.createElement('span');
        shiftedGlyph.className = 'kruti-key-shifted';
        shiftedGlyph.textContent = keyData.shifted;

        const englishKey = document.createElement('span');
        englishKey.className = 'kruti-key-english';
        englishKey.textContent = keyData.key;

        const normalGlyph = document.createElement('span');
        normalGlyph.className = 'kruti-key-normal';
        normalGlyph.textContent = keyData.normal;

        keyElement.appendChild(shiftedGlyph);
        keyElement.appendChild(englishKey);
        keyElement.appendChild(normalGlyph);
      }

      // These are display-only elements, not clickable typing controls.
      keyElement.setAttribute('aria-hidden', 'true');

      row.appendChild(keyElement);
    });

    keyboard.appendChild(row);
  });

  container.appendChild(keyboard);
}

// ============================================================================
// 12. ALT-CODE CHEAT SHEET DATA & TABLE RENDERING
// ============================================================================

/*
 * The examples and extended characters below are transcribed from the
 * Kruti Dev 055 PDF text supplied in the conversation.
 *
 * ASCII entries use the corresponding English keyboard character as Key.
 * Extended entries use "-" because the supplied PDF does not specify a key.
 * Blank examples are intentionally left blank where the PDF has no example.
 */

const ALT_CODE_EXAMPLES = {
  34: 'iq”i] d”V',
  35: '#i;k',
  39: '‘;ke] ‘krd',
  41: '‘kq)',
  44: ',d',
  45: 'iw.kZfojke-',
  46: 'l.k',
  47: '/kkdVk',

  58: ':i',
  59: ';orekG',
  60: '<x',
  61: 'i=',
  62: '>xk',
  63: '?kVuk] ?;kos',

  66: 'Blk',
  67: '‘kCn',
  68: 'f’kDdk',
  69: 'lkSE;',
  70: 'rF;',
  71: 'dkG',
  72: 'lH;',
  73: 'izkIr',
  74: 'Je',
  75: 'Kku',
  76: 'LFkG',
  77: 'Mck',
  78: 'Nku',
  79: 'O;Drh',
  80: 'dksVkZP;k',
  81: 'QGk',
  82: 'iRrk',
  83: 'uS_R;',
  84: 'jkT;',
  85: 'U;k;ky;',
  86: 'Viky',
  87: 'okWjaV',
  88: 'vX.kh',
  89: 'dY;k.k',
  90: 'vtZ',

  91: '[kVyk',
  95: '_”kh',
  96: 'i`Foh',

  97: 'vuqLokj vankt',
  98: 'bPNk',
  99: 'cj.kh',
  100: 'dyk',
  101: 'eu',
  102: 'fofgj',
  103: 'gok',
  104: 'uhjl',
  105: 'iou',
  106: 'jtk',
  107: '◌ा ek=k',
  108: 'lnj',
  109: 'mPp',
  110: 'nLr,sot',
  111: 'oj',
  112: 'pyk[kh',
  113: 'xqUgk',
  114: 'ryko',
  115: 'osG',
  116: 'tx',
  117: 'uG',
  118: 'vihy',
  119: 'nwj',
  120: 'xor',
  121: 'yyhr',
  122: 'izFke',
  123: 'i{kdkj',
  124: 'x|',
  125: 'f}rh;',
  126: 'd sl'
};

// Extended Alt-Code entries exactly as supplied in the PDF text.
// Format: [display character, numeric code, key, use example]
const ALT_CODE_EXTENDED_ROWS = [
  ['‚', 130, '-', '‘k‚i'],
  ['ƒ', 131, '-', '?kj'],
  ['„', 132, '-', 'cz„'],
  ['…', 133, '-', 'Mk…yx'],
  ['‡', 135, '-', 'vk‡ku'],
  ['‰', 137, '-', 'O;‰h'],
  ['Š', 138, '-', ''],
  ['‹', 139, '-', '‹okl'],
  ['Œ', 140, '-', ''],
  ['‘', 145, '-', ''],
  ['’', 146, '-', ''],
  ['“', 147, '-', ''],
  ['”', 148, '-', ''],
  ['•', 149, '-', ''],
  ['–', 150, '-', ''],

  ['—', 151, '-', ''],
  ['˜', 152, '-', ''],
  ['™', 153, '-', ''],
  ['›', 155, '-', ''],
  ['Ÿ', 159, '-', ''],
  ['(Unbreakable Space)', 160, '-', ''],
  ['¡', 161, '-', ''],
  ['¢', 162, '-', ''],
  ['£', 163, '-', ''],
  ['¤', 164, '-', ''],
  ['¥', 165, '-', ''],
  ['¦', 166, '-', ''],
  ['§', 167, '-', ''],
  ['¨', 168, '-', ''],
  ['©', 169, '-', ''],
  ['ª', 170, '-', ''],
  ['«', 171, '-', ''],
  ['¬', 172, '-', ''],
  ['-', 173, '-', ''],
  ['®', 174, '-', ''],
  ['¯', 175, '-', ''],
  ['°', 176, '-', ''],
  ['±', 177, '-', ''],
  ['³', 179, '-', ''],
  ['´', 180, '-', ''],
  ['¶', 182, '-', ''],
  ['·', 183, '-', ''],
  ['¸', 184, '-', ''],
  ['º', 186, '-', ''],
  ['»', 187, '-', ''],
  ['¼', 188, '-', ''],
  ['½', 189, '-', ''],
  ['¾', 190, '-', ''],
  ['¿', 191, '-', ''],
  ['À', 192, '-', ''],
  ['Á', 193, '-', ''],
  ['Ã', 195, '-', ''],
  ['Ä', 196, '-', ''],
  ['Å', 197, '-', ''],
  ['Æ', 198, '-', ''],
  ['Ç', 199, '-', ''],
  ['È', 200, '-', ''],
  ['É', 201, '-', ''],
  ['Ê', 202, '-', ''],
  ['Ë', 203, '-', ''],
  ['Ì', 204, '-', ''],
  ['Í', 205, '-', ''],
  ['Î', 206, '-', ''],
  ['Ï', 207, '-', ''],
  ['Ð', 208, '-', ''],
  ['Ñ', 209, '-', ''],
  ['Ò', 210, '-', ''],
  ['Ó', 211, '-', ''],
  ['Ô', 212, '-', ''],
  ['Ö', 214, '-', ''],
  ['Ø', 216, '-', ''],
  ['Ù', 217, '-', ''],
  ['Ú', 218, '-', ''],
  ['Û', 219, '-', ''],
  ['Ü', 220, '-', ''],
  ['Ý', 221, '-', ''],
  ['Þ', 222, '-', ''],
  ['ß', 223, '-', ''],
  ['à', 224, '-', ''],
  ['á', 225, '-', ''],
  ['â', 226, '-', ''],
  ['ã', 227, '-', ''],
  ['ä', 228, '-', ''],
  ['å', 229, '-', ''],
  ['æ', 230, '-', ''],
  ['ç', 231, '-', ''],
  ['è', 232, '-', ''],
  ['é', 233, '-', ''],
  ['ê', 234, '-', ''],
  ['ë', 235, '-', ''],
  ['ì', 236, '-', ''],
  ['í', 237, '-', ''],
  ['î', 238, '-', ''],
  ['ï', 239, '-', ''],
  ['ð', 240, '-', ''],
  ['ñ', 241, '-', ''],
  ['ó', 243, '-', ''],
  ['ô', 244, '-', ''],
  ['õ', 245, '-', ''],
  ['ö', 246, '-', ''],
  ['÷', 247, '-', ''],
  ['ø', 248, '-', ''],
  ['ù', 249, '-', '']
];

/**
 * Creates one Alt-Code table row.
 */
function createAltCodeRow(character, code, key, example) {
  const tr = document.createElement('tr');

  // Character column
  const characterCell = document.createElement('td');
  characterCell.className = 'kruti-sample';
  characterCell.textContent = character;

  // Alt Code column
  const codeCell = document.createElement('td');
  codeCell.textContent = `Alt + ${String(code).padStart(4, '0')}`;

  // Key column
  const keyCell = document.createElement('td');
  keyCell.textContent = key || '';

  // Use Example column — must use Kruti Dev font
  const exampleCell = document.createElement('td');
  exampleCell.className = 'kruti-sample alt-code-example';
  exampleCell.textContent = example || '';

  tr.appendChild(characterCell);
  tr.appendChild(codeCell);
  tr.appendChild(keyCell);
  tr.appendChild(exampleCell);

  return tr;
}

/**
 * Populates the two independently scrollable Alt-Code tables.
 *
 * Left table: 0033–0150
 * Right table: 0151–0249
 */
function renderAltCodeTables() {
  const leftBody = document.getElementById('altCodeTableLeft');
  const rightBody = document.getElementById('altCodeTableRight');

  if (!leftBody || !rightBody) {
    console.warn(
      'Alt-Code table elements were not found. Check altCodeTableLeft and altCodeTableRight in index.html.'
    );
    return;
  }

  leftBody.replaceChildren();
  rightBody.replaceChildren();

  // --------------------------------------------------------------------------
  // ASCII entries: Alt + 0033 through Alt + 0126.
  // The English character is also the Key column value.
  // --------------------------------------------------------------------------
  for (let code = 33; code <= 126; code++) {
    const character = String.fromCharCode(code);
    const example = ALT_CODE_EXAMPLES[code] || '';

    leftBody.appendChild(
      createAltCodeRow(
        character,
        code,
        character,
        example
      )
    );
  }

  // --------------------------------------------------------------------------
  // Extended entries: codes 0130–0150 and 0151–0249.
  // The PDF does not provide a physical key for these entries.
  // --------------------------------------------------------------------------
  ALT_CODE_EXTENDED_ROWS.forEach(([character, code, key, example]) => {
    const row = createAltCodeRow(
      character,
      code,
      key,
      example
    );

    if (code >= 33 && code <= 150) {
      leftBody.appendChild(row);
    } else if (code >= 151 && code <= 249) {
      rightBody.appendChild(row);
    }
  });
}

// ============================================================================
// 13. LIVE MARATHI KRUTI DEV ALT-CODE GLYPH MAP
// ============================================================================
function renderLiveGlyphMap() {
  const grid = document.getElementById('liveGlyphGrid');

  if (!grid) return;

  // Complete Windows-1252 mapping for bytes 128..159.
  const win1252Map = {
    128: 0x20ac,
    130: 0x201a,
    131: 0x0192,
    132: 0x201e,
    133: 0x2026,
    134: 0x2020,
    135: 0x2021,
    136: 0x02c6,
    137: 0x2030,
    138: 0x0160,
    139: 0x2039,
    140: 0x0152,
    142: 0x017d,
    145: 0x2018,
    146: 0x2019,
    147: 0x201c,
    148: 0x201d,
    149: 0x2022,
    150: 0x2013,
    151: 0x2014,
    152: 0x02dc,
    153: 0x2122,
    154: 0x0161,
    155: 0x203a,
    156: 0x0153,
    158: 0x017e,
    159: 0x0178
  };

  // Highlighted Marathi-essential Alt-codes.
  const marathiHighlights = new Set([
    170, // ª -> ्र
    184, // ¸ -> य्
    188, // ¼ -> (
    189, // ½ -> )
    204, // Ì -> क्क
    216, // Ø -> क्र
    217, // Ù -> त्त
    218  // Ú -> र्‍
  ]);

  // Undefined Windows-1252 control bytes and soft-hyphen.
  const skippedCodes = new Set([
    129,
    141,
    143,
    144,
    157,
    173
  ]);

  const cells = [];

  for (let code = 33; code <= 255; code++) {
    if (skippedCodes.has(code)) continue;

    const unicodePoint = win1252Map[code] || code;
    const ch = String.fromCharCode(unicodePoint);
    const padded = String(code).padStart(4, '0');

    const highlightClass = marathiHighlights.has(code)
      ? ' glyph-cell-marathi'
      : '';

    cells.push(`
      <div class="glyph-cell${highlightClass}" title="Hold Left Alt and type ${padded} on Numpad">
        <span class="glyph-char">${escapeHtml(ch)}</span>
        <span class="glyph-code">Alt+${padded}</span>
      </div>
    `);
  }

  grid.innerHTML = cells.join('');
}
