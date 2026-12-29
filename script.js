/* ============================================================================
   ARCHIVE TERMINAL — CONSOLIDATED SCRIPT
   Replace the previous JavaScript with this file.

   REQUIRED EXISTING HTML IDS:
   login-screen, access-key, login-error, login-button,
   terminal-screen, system-status, session-label, prompt,
   output, command-form, command-input,
   forum-screen, forum-messages, forum-nickname, forum-persona,
   forum-send, forum-input, forum-close,
   finale-screen (may be empty; its contents are created here),
   recording (audio element; optional).

   Load Supabase JS v2 BEFORE this script, and load this script with defer
   or immediately before </body>.

   IMPORTANT SECURITY NOTE:
   - The anon/publishable key is intended for browser use; NEVER put service_role here.
   - FILES and secret keys below are client-side story configuration, not real
     encryption. Anyone with DevTools can inspect them. Put truly confidential
     story content behind a server-side/Edge Function check instead.
   - Admin RLS policies above identify the admin by the configured admin email.
   ============================================================================ */

"use strict";

/* ============================ CONFIGURATION ============================== */
const CONFIG = {
  supabaseUrl: "https://qqgkskvjjctwsvubtgzk.supabase.co",
  supabaseAnonKey: "sb_publishable_mYvkOUuYUhbCqm_SbV5YOg_xLKmTw4w",
  playerEmail: "player@example.com",
  adminEmail: "booscocos2@gmail.com",
  playerNickname: "Noa_6854",
  initialArchiveTime: "2019-06-14T21:43:00.000Z",
  decryptCode: "CHANGE_THIS_DECRYPT_CODE",
  recordingPath: "assets/audio/recording.mp3",
  typewriterDelay: 90,
  endingLineDuration: 10000,
  endingFinalFadeDuration: 20000,
  activityHistoryLimit: 50,
  finaleHistoryLimit: 300
};

const INTRO_TEXT = [
  " ",
  "//// BOOT SEQUENCE: COMPLETE ////",
  "MEMORY CHECK .......... OK",
  "ARCHIVE INDEX ......... DAMAGED",
  "REMOTE CONNECTION ..... UNSTABLE",
  " ",
  "You are connected to an abandoned archive terminal.",
  "Some records were recovered. Others were not.",
  "The timestamps do not agree.",
  "The names do not agree.",
  " ",
  "If you are looking for answers, start with the files.",
  "Type HELP to list available commands.",
  " "
];

// File settings:
// visible: false => hidden from LS until its secret is decrypted.
// secret: null => no key required; secret: "KEY" => DECRYPT KEY required.
// sequential: true => finish each line before starting the next.
// glitch: true => apply digital glitch to each line.
const FILES = {
  "readme.txt": {
    visible: true,
    glitch: false,
    sequential: false,
    secret: null,
    content: [
      "ARCHIVE TERMINAL / README",
      "........................................",
      "This machine stores fragments of a private archive.",
      "Some entries were copied from damaged media.",
      "Do not assume that the newest record is the truth.",
      " ",
      "Try STATUS, then LS."
    ]
  },
  "interview.log": {
    visible: true,
    glitch: false,
    sequential: true,
    secret: null,
    content: [
      "BEGIN LOG",
      "River:-wait:300--slow- —mic on…there we go. This is for my file?-slow-",
      "Overseer-B:-wait:300--slow- Yeah, just describe yourself and your work.-slow-",
      "River:-wait:300--slow- It's not all that big a deal.-slow-",
      "Overseer-B:-slow- Only about sixty-three percent of our database.-slow-",
      "River:-wait:300- [Laughs]-wait:300--slow- It's just infrastructure. I'm glad I can still help.-slow-",
      "Overseer-B:-slow- That's right, too… Are you, you know, feeling okay? After 404?-slow-",
      "-wait:2000--slow-...-slow-",
      "River:-wait:300--slow- Don't tell anyone. [Laughs]-wait:300- I mean, other than whoever bothers to read my file.-slow-",
      "Overseer-B:-fast- I won't.-fast-",
      "River:-wait:500--slow- [Pause.] I… I don't know. I feel strange. Disconnected, I guess. It's nice being able to take a look at the data I'm working with, but I can't help but feel like it's starting to…-slow-",
      "-wait:2000--slow-...-slow-",
      "River:-wait:300--slow- …no, no, I'm okay. I'm okay. I have to keep looking into this. I feel like I'm just on the verge of something big, you know? Something that'll save lives. I have to keep at it just a little longer. I can't let it=pink=—her—=pink=-slow-",
      "[the room wavers.]",
      "-wait:2000--slow-...-slow-",
      "River:-wait:300--slow- …gh. Sorry. It's fine.-slow-",
      "Overseer-B:-wait:300--slow- [Hushed] Just… take care of yourself, okay?-slow-",
      "River:-wait:300--slow- Yeah. Thanks, -redact-Kat-redact-.-slow-",
      "-slow-[Both laugh weakly.]-slow-",
      "END LOG"
    ]
  },
  "incident_04.log": {
    visible: false,
    glitch: true,
    sequential: false,
    secret: "INCIDENT", // Change this key if you prefer another one.
    content: [
      "RECOVERED LOG // INCIDENT 04",
      "........................................",
      "[ 02:14:08 ] connection opened",
      "[ 02:14:11 ] user: ????????",
      "[ 02:14:13 ] audio buffer: damaged",
      "[ 02:14:17 ] she said she could hear it",
      "[ 02:14:18 ] she said it was behind the wa11",
      "[ 02:14:19 ] ?????? ?????? ??????",
      "[ 02:14:20 ] DO NOT LET IT KNOW YOU FOUND THIS",
      " ",
      "RECOVERY ERROR: 7 BLOCKS MISSING",
      "///// END OF RECOVERED DATA /////"
    ]
  },
  "exploration.log": {
  visible: true,
  glitch: false,
  sequential: true,
  secret: null,
  content: [
    "-wait:1000-RECOVERED EXPLORATION LOG // ENTITY NULL",
    "LOCATION: LEVEL 404",
    "EXPLORATION TEAM: SENIOR ARCHIVIST A. RIVER",
    "DATE: [DATA LOST]",
    "",
    "-wait:2000-///// BEGIN LOG /////",
    "",
    "-slow-[Muffled scraping.]-slow-",
    "",
    "River:-slow- ...rolling.-slow-",
    "River:-slow- This is Senior Archivist A. River, currently on Level 4, recording for the M.E.G.-slow-",
    "River:-slow- I'm going to perform a controlled clip into Level 404.-slow-",
    "River:-slow- This audio is streaming back to my workstation, so if I don't make it back, uh...-slow-",
    "-wait:5000-[Pause.]",
    "River:-slow- Kat can archive it for me, yeah?-slow-",
    "River:-slow- Kat, if you're listening, I...-slow-",
    "-wait:5000-[Pause.]",
    "River:-slow- ...no, I'll tell you that off the record.-slow-",
    "River:-slow- Just keep me in your thoughts, okay?-slow-",
    "River:-slow- I'll be thinking about you, too.-slow-",
    "River:-slow- It keeps me anchored, you know?-slow-",
    "",
    "-slow-[Laughter, then a barely audible sigh.]-slow-",
    "",
    "-wait:3000-River:-slow- Here goes.-slow-",
    "",
    "-wait:5000-[Radio interference.]",
    "-slow-[Momentary silence as the recording device clips.]-slow-",
    "",
    "-wait:5000-[Howling wind is audible.]",
    "",
    "River:-slow- ...Oh.-slow-",
    "",
    "-wait:3000-River:-slow- Oh, it's...-slow-",
    "",
    "-slow--jitter-[Choked laughter.]-jitter--slow-",
    "",
    "-wait:5000-River:-slow--jitter- ...hello again, _my love._-jitter--slow-",
    "",
    "-wait:5000-[WARNING: AUDIO ANOMALY DETECTED]",
    "",
    "-corrupt-I dont want you to see this-corrupt-",
    "",
    "-wait:5000--slow-This audio recording has been encrypted; please type DECRYPT NULL to decrypt this file.-slow-"
  ]
},
"entity-null-404.log": {
  visible: false,
  glitch: true,
  sequential: true,
  secret: "NULL",
  content: [
    "-wait:5000-River:-slow--jitter- ...hello again, _my love._-jitter--slow-",
    "",
    "-wait:5000-[WARNING: AUDIO ANOMALY DETECTED]",
    "-slow-[ORIGINAL AUDIO IRRETRIEVABLE]-slow-",
    "-slow-[AUDITORY HALLUCINATION TRANSCRIPT FOLLOWS]-slow-",
    "",
    "-wait:5000-=pink=-slow-dance with me-slow-=pink=",
    "",
    "-wait:3000-=pink=-slow-dance with me, darling, i miss you-slow-=pink=",
    "",
    "-wait:5000-=pink=-slow-it seems-slow-=pink=",
    "",
    "=pink=-slow-it seems there are still things you need to learn about the world, little ones.-slow-=pink=",
    "",
    "=pink=-slow-silly chittering people worrying yourselves to death in a damp attic.-slow-=pink=",
    "",
    "-wait:3000-=pink=-slow-every human being has been fundamentally broken, you see.-slow-=pink=",
    "",
    "=pink=-slow-never in the course of history has there been a single person left unscathed by the suffocating experience of being alive.-slow-=pink=",
    "",
    "-wait:3000-=pink=-slow-no one is happy.-slow-=pink=",
    "",
    "=pink=-slow-we all miss someone desperately, sucking a hole in our hearts, don't we?-slow-=pink=",
    "",
    "-wait:5000-=pink=-slow-don't you have someone you miss, dear listener?-slow-=pink=",
    "",
    "=pink=-slow-family, or a companion, or a lover.-slow-=pink=",
    "",
    "=pink=-slow-earthly comforts, sunlight, fresh air.-slow-=pink=",
    "",
    "-wait:5000-=pink=-slow-but you've all forgotten me.-slow-=pink=",
    "",
    "=pink=-slow-in your silly pursuits of temporary happiness, you've left me behind.-slow-=pink=",
    "",
    "-wait:3000-=pink=-slow-and oh! how i drown in the unshed tears!-slow-=pink=",
    "",
    "-wait:5000-=pink=-slow-but don't worry, my darling, i still love you.-slow-=pink=",
    "",
    "=pink=-slow-i created this place so i can finally hold you in my embrace.-slow-=pink=",
    "",
    "-wait:5000-=pink=-slow-won't you remember?-slow-=pink=",
    "",
    "-wait:5000-=pink=-slow-won't you come home?-slow-=pink=",
    "",
    "-wait:5000--slow-[Distant muttering.]-slow-",
    "",
    "-slow-[Radio interference.]-slow-",
    "",
    "-wait:3000-[Sound of breaking glass.]",
    "-slow-[Muttering becomes recognizable as speech.]-slow-",
    "",
    "River:-slow- ...body.-slow-",
    "-wait:2000-River:-slow- Burn my fucking body.-slow-",
    "-wait:1000-River:-slow- Burn my fucking body.-slow-",
    "-wait:1000-River:-slow--jitter- BURN MY FUCKING BODY.-jitter--slow-",
    "",
    "-wait:5000-[RADIO INTERFERENCE]",
    "-slow-[SIGNAL CORRUPTED]-slow-",
    "-slow-[REMAINDER OF RECORDING UNINTELLIGIBLE]-slow-",
    "",
    "-wait:5000-///// END LOG /////",
    "",
    "-wait:3000-[POST-RECOVERY REPORT]",
    "SUBJECT: A. RIVER",
    "STATUS: RECOVERED FROM LEVEL 4",
    "TIME SINCE TRANSMISSION: 6 HOURS",
    "CONDITION: CATATONIC",
    "",
    "-wait:3000-[ADDITIONAL DATA RECOVERED]",
    "",
    "=pink=-slow-I made it back in one piece.-slow-=pink=",
    "",
    "-wait:3000-=pink=-slow-I think.-slow-=pink=",
    "",
    "=pink=-slow-I saw her there.-slow-=pink=",
    "",
    "-wait:5000-=pink=-slow-I miss her.-slow-=pink=",
    "",
    "=pink=-slow-More than anything.-slow-=pink=",
    "",
    "=pink=-slow-I don't even remember who she is.-slow-=pink=",
    "",
    "-wait:5000-=pink=-slow-Something's wrong.-slow-=pink=",
    "",
    "-wait:5000-=pink=-slow-her name is Nostalgi Gaius.-slow-=pink=",
    "",
    "-wait:5000-=pink=-slow-that's all i remember-slow-=pink=",
    "",
    "-wait:5000-[END OF RECOVERED DATA]",
    "",
    "=pink=-slow-///// won't you come home? /////-slow-=pink="
    ]
  },
  "draft_unsent.txt": {
    visible: false,
    glitch: false,
    sequential: false,
    secret: "lol",
    content: [
      "DRAFT // NEVER SENT",
      "........................................",
      "I keep rewriting this because every version sounds",
      "like an excuse.",
      " ",
      "If you find the archive, please read the dates twice.",
      "There is something wrong with the order."
    ]
  }
};

const FORUM_PERSONAS = {
  admin: ["Moderator", "Witness", "ArchiveUser", "Researcher", "Unknown"]
};

const FINALE_LINES = [
  "//// PRIVATE CHANNEL OPEN ////",
  "-wait:2000-",
  "-slow-hello?-slow-",
  "-wait:2000- ",
  "-slow-I wondered when you would get here.-slow-",
  "-slow-you found the parts they left behind.-slow-",
  "-slow-but you still think this is about what happened to her.-slow-",
  "-wait:2000- ",
  "-slow-there is one thing you were never told.-slow-",
  "-wait:2000- ",
  "-slow-We will meet at The End-slow-",
  "-wait:2000-",
  "-jitter-.... connection unstable ....-jitter-"
];

// Each non-empty line stays on screen for 10 seconds.
// The last non-empty line fades away over 20 seconds.
const ENDING_LINES = FINALE_LINES;

const ENTITY_NAMES = ["ENTITY A", "ENTITY B", "ENTITY C"];
const $ = id => document.getElementById(id);
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const supabaseReady = Boolean(
  CONFIG.supabaseUrl &&
  CONFIG.supabaseUrl.startsWith("https://") &&
  CONFIG.supabaseAnonKey &&
  CONFIG.supabaseAnonKey.length > 20 &&
  window.supabase &&
  typeof window.supabase.createClient === "function"
);

const db = supabaseReady
  ? window.supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabaseAnonKey)
  : null;

let currentUser = null;
let currentRole = null;
let currentNickname = CONFIG.playerNickname || "Noa_6854";
let finaleUnlocked = false;
let redactionsUnlocked = false;
let commandBusy = false;
let finaleOpening = false;
let finaleStarted = false;
let endingRunning = false;
let currentEntityName = "ENTITY A";

const decryptedFiles = new Set();
const renderedFinaleMessageIds = new Set();

let archiveClock = {
  archive_time: CONFIG.initialArchiveTime,
  real_anchor: new Date().toISOString()
};

let chatChannel = null;
let clockChannel = null;
let activityChannel = null;
let finaleChannel = null;
let finaleControlChannel = null;

/* ============================= UTILITIES ================================== */
function show(id) {
  const element = $(id);
  if (element) element.classList.remove("hidden");
}

function hide(id) {
  const element = $(id);
  if (element) element.classList.add("hidden");
}

function setScreen(screenId) {
  ["login-screen", "terminal-screen", "forum-screen", "finale-screen"]
    .forEach(id => hide(id));
  show(screenId);
}

function appendText(parent, text) {
  parent.appendChild(document.createTextNode(String(text)));
}

function isAdmin() {
  return currentRole === "admin";
}

/* =========================== TEXT MARKER ENGINE =========================== */
const EFFECT_CLASSES = {
  glitch: "fx-glitch",
  jitter: "fx-jitter",
  corrupt: "fx-corrupt",
  redact: "fx-redact",
  hide: "fx-redact",
  flip: "fx-flip",
  shake: "fx-shake",
  blink: "fx-blink",
  big: "fx-big"
};

const COLOR_CLASSES = {
  red: "color-red",
  pink: "color-pink",
  yellow: "color-yellow",
  white: "color-white",
  dim: "color-dim"
};

const CORRUPT_CHARS = "█⟁▓⛧▒⍟░※☢⌘☣▄☠▀⚠▌⛓▐⌬";
const MARKER_PATTERN = /-wait:\d+-|-(?:glitch|jitter|corrupt|redact|hide|flip|shake|blink|big|slow|fast)-|=(?:red|pink|yellow|white|dim)=|\*|_|~/g;

function parseMarkedText(source) {
  source = String(source ?? "");
  const result = [];
  let position = 0;

  while (position < source.length) {
    MARKER_PATTERN.lastIndex = position;
    const match = MARKER_PATTERN.exec(source);

    if (!match) {
      result.push({ type: "text", value: source.slice(position) });
      break;
    }

    const markerStart = match.index;
    const marker = match[0];
    if (markerStart > position) {
      result.push({ type: "text", value: source.slice(position, markerStart) });
    }
    position = markerStart + marker.length;

    if (marker.startsWith("-wait:")) {
      result.push({ type: "wait", value: Number(marker.match(/\d+/)[0]) });
      continue;
    }

    let name;
    let closing;
    if (marker.startsWith("=")) {
      name = marker.slice(1, -1);
      closing = marker;
    } else if (marker === "*" || marker === "_" || marker === "~") {
      name = marker === "*" ? "bold" : marker === "_" ? "italic" : "strike";
      closing = marker;
    } else {
      name = marker.slice(1, -1);
      closing = marker;
    }

    const closingIndex = source.indexOf(closing, position);
    if (closingIndex === -1) {
      result.push({ type: "text", value: marker });
      continue;
    }

    const inner = source.slice(position, closingIndex);
    result.push({ type: "group", name, children: parseMarkedText(inner) });
    position = closingIndex + closing.length;
  }

  return result;
}

function getCharacters(text) {
  if (typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
    const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    return [...segmenter.segment(text)].map(item => item.segment);
  }
  return Array.from(text);
}

async function renderTextNodes(parent, nodes, options = {}) {
  const delay = Math.max(0, Number(options.delay ?? 0));
  const animate = options.animate !== false;

  for (const token of nodes) {
    if (token.type === "text") {
      const chars = getCharacters(token.value);
      if (!animate || delay === 0) {
        appendText(parent, token.value);
      } else {
        for (const character of chars) {
          appendText(parent, character);
          await sleep(delay);
        }
      }
      continue;
    }

    if (token.type === "wait") {
      if (animate) await sleep(Math.min(token.value, 30000));
      continue;
    }

    if (token.type !== "group") continue;

    const element = document.createElement("span");
    const name = token.name;
    const childOptions = { ...options };

    if (name === "slow") childOptions.delay = CONFIG.typewriterDelay;
    if (name === "fast") childOptions.delay = 0;

    if (COLOR_CLASSES[name]) element.classList.add(COLOR_CLASSES[name]);
    if (EFFECT_CLASSES[name]) element.classList.add(EFFECT_CLASSES[name]);
    if (name === "bold") element.classList.add("fx-bold");
    if (name === "italic") element.classList.add("fx-italic");
    if (name === "strike") element.classList.add("fx-strike");

    if ((name === "redact" || name === "hide") && !redactionsUnlocked) {
      element.classList.add("fx-redact");
      element.setAttribute("aria-label", "CLASSIFIED");
      element.dataset.classified = "true";
    }

    parent.appendChild(element);
    await renderTextNodes(element, token.children, childOptions);

    if (name === "glitch") element.dataset.text = element.textContent;
    if (name === "corrupt") startCorruption(element);
  }
}

async function renderMarkedText(container, text, options = {}) {
  await renderTextNodes(container, parseMarkedText(text), {
    animate: options.animate !== false,
    delay: options.delay ?? 0
  });
}

function startCorruption(element) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) {
    textNodes.push({ node: walker.currentNode, original: walker.currentNode.nodeValue });
  }
  if (!textNodes.length) return;

  const corrupt = () => {
    if (!element.isConnected) {
      clearInterval(element._corruptTimer);
      return;
    }
    textNodes.forEach(item => {
      item.node.nodeValue = getCharacters(item.original).map(character => {
        if (/\s/.test(character)) return character;
        return CORRUPT_CHARS[Math.floor(Math.random() * CORRUPT_CHARS.length)];
      }).join("");
    });
  };

  corrupt();
  element._corruptTimer = setInterval(corrupt, 100);
}

function unlockRedactions() {
  redactionsUnlocked = true;
  document.querySelectorAll(".fx-redact").forEach(element => {
    element.classList.remove("fx-redact");
    element.removeAttribute("aria-label");
    delete element.dataset.classified;
  });
}

/* ========================== INJECTED CSS ================================== */
function injectArchiveStyles() {
  if ($("archive-runtime-styles")) return;
  const style = document.createElement("style");
  style.id = "archive-runtime-styles";
  style.textContent = `
    :root { --archive-ink-2:#FF4FD8; --archive-ink-3:#4FF8FF; }
    .fx-glitch { position:relative; display:inline-block; color:inherit; font:inherit; letter-spacing:inherit; isolation:isolate; }
    .fx-glitch::before,.fx-glitch::after { content:attr(data-text); position:absolute; inset:0; width:100%; height:100%; overflow:hidden; pointer-events:none; white-space:pre; }
    .fx-glitch::before { color:var(--archive-ink-2); clip-path:inset(0 0 55% 0); animation:archive-glitch-a 2.6s steps(1) infinite; }
    .fx-glitch::after { color:var(--archive-ink-3); clip-path:inset(45% 0 0 0); animation:archive-glitch-b 2.6s steps(1) infinite; }
    @keyframes archive-glitch-a { 0%,12%,20%,55%,100%{transform:translate(0);opacity:0} 13%{transform:translate(-5px,-2px);opacity:.9} 16%{transform:translate(4px,1px);opacity:.9} 48%{transform:translate(-3px,2px);opacity:.9} 51%{transform:translate(2px,-1px);opacity:.9} }
    @keyframes archive-glitch-b { 0%,14%,22%,60%,100%{transform:translate(0);opacity:0} 15%{transform:translate(5px,2px);opacity:.9} 18%{transform:translate(-4px,-1px);opacity:.9} 52%{transform:translate(3px,-2px);opacity:.9} 56%{transform:translate(-2px,1px);opacity:.9} }
    .fx-jitter { display:inline-block; position:relative; color:inherit; font:inherit; letter-spacing:inherit; animation:archive-jitter 1.9s steps(1) infinite; }
    @keyframes archive-jitter { 0%,7%,15%,55%,100%{transform:none;opacity:1} 8%{transform:skewX(-14deg) translateX(-4px)} 10%{transform:skewX(10deg) translateX(3px)} 12%{transform:translateY(-3px);opacity:.6} 46%{transform:skewX(8deg)} 48%{transform:skewX(-6deg) translateY(2px);opacity:.75} 50%{transform:translateX(2px)} }
    .fx-corrupt { display:inline-block; color:inherit; font-family:monospace; text-shadow:0 0 4px currentColor; }
    .fx-redact { position:relative; display:inline-block; color:transparent!important; background:#000!important; text-shadow:none!important; border-radius:1px; user-select:none; pointer-events:none; }
    .fx-redact * { visibility:hidden!important; }
    .fx-redact::after { content:""; position:absolute; inset:0; z-index:5; background:#000; pointer-events:none; }
    .fx-flip { display:inline-block; transform:rotate(180deg); }
    .fx-shake { display:inline-block; animation:archive-shake .09s infinite; }
    @keyframes archive-shake { 0%{transform:translate(0,0)} 25%{transform:translate(-2px,1px)} 50%{transform:translate(2px,-1px)} 75%{transform:translate(-1px,2px)} 100%{transform:translate(0,0)} }
    .fx-blink { animation:archive-blink 1.2s steps(2,start) infinite; }
    @keyframes archive-blink { to{visibility:hidden} }
    .fx-big { display:inline-block; font-size:1.8em; font-weight:900; letter-spacing:.08em; text-shadow:0 0 8px currentColor; }
    .color-red { color:#ff3333; text-shadow:0 0 7px #f00; }
    .color-pink { color:#ff80cf; text-shadow:0 0 7px #ff35ae; }
    .color-yellow { color:#ffd166; text-shadow:0 0 7px #ffb000; }
    .color-white { color:#fff; text-shadow:0 0 8px #fff; }
    .color-dim { color:rgba(75,145,105,.48); }
    .fx-bold { font-weight:900; color:inherit; text-shadow:0 0 8px currentColor; }
    .fx-italic { font-style:italic; }
    .fx-strike { text-decoration:line-through; text-decoration-color:#ff3333; }
    .file-glitch-line { display:inline-block; }
    #finale-screen.archive-finale-screen { position:relative; min-height:100%; box-sizing:border-box; padding:24px; color:#b6edba; background:#050907; }
    .archive-finale-shell { width:min(920px,100%); margin:0 auto; display:flex; flex-direction:column; gap:18px; }
    .archive-finale-title { color:#79ba81; letter-spacing:.14em; font-weight:700; font-size:14px; }
    #finale-output { min-height:90px; white-space:pre-wrap; line-height:1.65; }
    #finale-chat { border-top:1px solid rgba(120,190,130,.25); padding-top:16px; }
    #finale-chat-messages { display:flex; flex-direction:column; gap:12px; max-height:46vh; min-height:180px; overflow-y:auto; padding:12px; background:rgba(0,0,0,.25); border:1px solid rgba(120,190,130,.2); }
    .finale-message { max-width:90%; padding:9px 12px; border:1px solid rgba(120,190,130,.18); background:rgba(30,55,35,.25); overflow-wrap:anywhere; }
    .finale-message.player-message { align-self:flex-end; border-color:rgba(80,210,120,.35); }
    .finale-message.entity-message { align-self:flex-start; }
    .finale-message-name { font-size:11px; letter-spacing:.12em; margin-bottom:5px; color:#88c98e; overflow-wrap:anywhere; }
    .post-nickname { display:inline; }
    .finale-message-time { font-size:10px; opacity:.5; margin-top:5px; }
    #finale-admin-controls { display:flex; align-items:center; gap:10px; margin:12px 0; flex-wrap:wrap; }
    #finale-admin-controls label { color:#79ba81; font-size:12px; letter-spacing:.1em; }
    #finale-entity-name { min-width:180px; max-width:100%; }
    #finale-entity-name,#finale-chat-input { color:#c8f2cd; background:#07100a; border:1px solid #315c38; padding:10px; font:inherit; }
    #finale-chat-form { display:flex; gap:8px; margin-top:10px; }
    #finale-chat-input { flex:1; min-width:0; }
    .archive-ui-button { color:#b9efc0; background:#102216; border:1px solid #477e50; padding:10px 14px; cursor:pointer; font:inherit; }
    .archive-ui-button:hover { background:#19351f; }
    .archive-finale-actions { display:flex; gap:10px; flex-wrap:wrap; }
    #ending-screen { position:fixed; inset:0; z-index:999999; display:flex; align-items:center; justify-content:center; background:#000; color:#eaffed; padding:30px; box-sizing:border-box; }
    #ending-screen.hidden { display:none!important; }
    #ending-text { width:min(900px,100%); text-align:center; font:inherit; font-size:clamp(18px,3vw,28px); line-height:1.8; overflow-wrap:anywhere; opacity:1; }
    #ending-text.fade-out { opacity:0; transition:opacity 20s linear; }
    @media(prefers-reduced-motion:reduce){.fx-glitch::before,.fx-glitch::after,.fx-jitter,.fx-shake,.fx-blink{animation:none!important} #ending-text.fade-out{transition:none!important}}
    @media(max-width:600px){#finale-screen.archive-finale-screen{padding:14px}.finale-message{max-width:100%}#finale-chat-form{flex-direction:column}}
  `;
  document.head.appendChild(style);
}

/* ============================= OUTPUT ==================================== */
function printLine(text = "", type = "") {
  const output = $("output");
  if (!output) return null;
  const node = document.createElement("div");
  node.className = "output-line" + (type ? " " + type : "");
  output.appendChild(node);
  renderMarkedText(node, text, { animate: true }).catch(error => {
    console.error("Text rendering failed:", error);
    node.textContent = String(text);
  });
  output.scrollTop = output.scrollHeight;
  return node;
}

function printLines(lines, type = "") {
  lines.forEach(line => printLine(line, type));
}

function clearOutput() {
  const output = $("output");
  if (output) output.replaceChildren();
}

/* ========================== ARCHIVE CLOCK ================================ */
function formatArchiveTimestamp(realTimestamp) {
  const realMs = new Date(realTimestamp || Date.now()).getTime();
  const baseMs = new Date(archiveClock.archive_time).getTime();
  const anchorMs = new Date(archiveClock.real_anchor).getTime();
  const shifted = new Date(baseMs + (realMs - anchorMs));
  return shifted.toLocaleString("en-GB", {
    timeZone: "UTC", day: "2-digit", month: "2-digit", year: "numeric",
    hour: "2-digit", minute: "2-digit", hour12: false
  });
}

function formatArchiveClock() {
  return formatArchiveTimestamp(new Date().toISOString());
}

async function loadArchiveClock() {
  if (!db) return;
  const { data, error } = await db.from("terminal_settings")
    .select("archive_time,real_anchor").eq("id", 1).maybeSingle();
  if (error) {
    console.warn("Could not load archive clock; using local default:", error.message);
    return;
  }
  if (data?.archive_time && data?.real_anchor) archiveClock = data;
}

async function changeArchiveClock() {
  if (!isAdmin()) {
    printLine("ACCESS DENIED: ADMINISTRATOR ONLY.", "error");
    return;
  }
  const requested = window.prompt(
    "SET ARCHIVE DATE AND TIME IN UTC (YYYY-MM-DD HH:MM)\nExample: 2019-06-14 21:43",
    "2019-06-14 21:43"
  );
  if (requested === null) return;
  const match = requested.trim().match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})$/);
  if (!match) {
    printLine("INVALID DATE. USE YYYY-MM-DD HH:MM.", "error");
    return;
  }
  const [, year, month, day, hour, minute] = match;
  const date = new Date(Date.UTC(+year, +month - 1, +day, +hour, +minute));
  if (date.getUTCFullYear() !== +year || date.getUTCMonth() !== +month - 1 ||
      date.getUTCDate() !== +day || date.getUTCHours() !== +hour ||
      date.getUTCMinutes() !== +minute) {
    printLine("INVALID DATE OR TIME.", "error");
    return;
  }
  const now = new Date().toISOString();
  const { error } = await db.from("terminal_settings").update({
    archive_time: date.toISOString(), real_anchor: now, updated_at: now
  }).eq("id", 1);
  if (error) {
    console.error("Archive clock update failed:", error);
    printLine("CLOCK UPDATE FAILED: " + error.message, "error");
    return;
  }
  await loadArchiveClock();
  printLine("ARCHIVE CLOCK UPDATED: " + formatArchiveClock(), "system");
  if ($("forum-screen") && !$("forum-screen").classList.contains("hidden")) {
    await refreshForumMessages();
  }
}

/* =========================== ACTIVITY MONITOR ============================ */
async function logActivity(eventType, details = {}) {
  if (!db || !currentUser?.id) return;
  const { error } = await db.from("terminal_activity").insert({
    user_id: currentUser.id,
    event_type: eventType,
    details
  });
  if (error) console.error("Activity logging failed:", error.message);
}

function formatActivityEvent(event) {
  const details = event.details || {};
  const safeDetails = { ...details };
  if (safeDetails.key) safeDetails.key = "[REDACTED]";
  return `[${formatArchiveTimestamp(event.created_at)}] [PLAYER ACTIVITY] ${String(event.event_type).toUpperCase()} / ${JSON.stringify(safeDetails)}`;
}

async function startOperatorMonitor() {
  if (!db || !isAdmin() || activityChannel) return;

  const { data, error } = await db.from("terminal_activity")
    .select("id,user_id,event_type,details,created_at")
    .neq("user_id", currentUser.id)
    .order("created_at", { ascending: false })
    .limit(CONFIG.activityHistoryLimit);
  if (!error && Array.isArray(data)) {
    data.reverse().forEach(event => printLine(formatActivityEvent(event), "system"));
  } else if (error) {
    console.warn("Could not load activity history:", error.message);
  }

  activityChannel = db.channel("operator-activity-monitor")
    .on("postgres_changes", {
      event: "INSERT", schema: "public", table: "terminal_activity"
    }, payload => {
      const event = payload.new;
      if (event.user_id !== currentUser?.id) {
        printLine(formatActivityEvent(event), "system");
      }
    })
    .subscribe(status => {
      if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
        console.error("Operator monitor channel:", status);
      }
    });
}

/* =========================== FILE ARCHIVE ================================ */
function listFiles() {
  printLine(" ");
  printLine("DIRECTORY: /ARCHIVE/RECOVERED", "system");
  printLine("........................................", "system");
  Object.entries(FILES).forEach(([name, file]) => {
    if (file.visible !== false || decryptedFiles.has(name)) printLine(name);
  });
  printLine(" ");
}

async function readFile(name) {
  if (!name) {
    printLine("USAGE: CAT [FILENAME]", "error");
    return;
  }
  const fileName = name.trim().toLowerCase();
  const file = FILES[fileName];
  await logActivity("file_read_attempt", { filename: fileName });

  if (!file || (file.visible === false && !decryptedFiles.has(fileName))) {
    printLine("ERROR: FILE NOT FOUND.", "error");
    return;
  }
  if (file.secret && !decryptedFiles.has(fileName)) {
    printLine(" ");
    printLine("ACCESS DENIED // FILE ENCRYPTED", "error");
    printLine("DECRYPTION KEY REQUIRED.", "system");
    printLine("USE: DECRYPT [KEY]", "system");
    printLine(" ");
    return;
  }

  printLine(" ");
  const output = $("output");

  async function renderOneLine(line) {
    const row = document.createElement("div");
    row.className = "output-line";
    output.appendChild(row);

    let target = row;
    if (file.glitch) {
      target = document.createElement("span");
      target.className = "fx-glitch file-glitch-line";
      row.appendChild(target);
    }
    await renderMarkedText(target, line, { animate: true });
    if (file.glitch) target.dataset.text = target.textContent;
    output.scrollTop = output.scrollHeight;
  }

  if (file.sequential === true) {
    // Do not create the next line until the current line has finished typing.
    for (const line of file.content) await renderOneLine(line);
  } else {
    // All lines begin together, while each line still processes its own markers.
    await Promise.all(file.content.map(line => renderOneLine(line)));
  }
  printLine(" ");
}

async function decrypt(code) {
  if (!code) {
    printLine("USAGE: DECRYPT [KEY]", "error");
    return;
  }
  const key = code.trim().toUpperCase();
  const matchingFiles = Object.entries(FILES).filter(([name, file]) =>
    file.secret && String(file.secret).trim().toUpperCase() === key && !decryptedFiles.has(name)
  );

  if (matchingFiles.length > 0) {
    matchingFiles.forEach(([name, file]) => {
      decryptedFiles.add(name);
      printLine(
        (file.visible === false ? "NEW FILE DISCOVERED: " : "FILE DECRYPTED: ") + name,
        file.glitch ? "glitch" : "system"
      );
    });
    await logActivity("decrypt_success", { key, files: matchingFiles.map(([name]) => name) });
    printLine("ACCESS GRANTED. USE CAT [FILENAME] TO READ.", "system");
    return;
  }

  // Keep the original global archive key for redaction release/audio recovery.
  if (CONFIG.decryptCode && key === CONFIG.decryptCode.trim().toUpperCase()) {
    unlockRedactions();
    await logActivity("archive_decrypt_success", {});
    printLines([
      " ",
      "//// DECRYPTION COMPLETE ////",
      "ARCHIVE FRAGMENT RECOVERED.",
      "AUDIO RECORDING FOUND.",
      " ",
      "The recovered recording is being played...",
      "A private channel may now be opened with FINALE.",
      " "
    ], "glitch");

    const audio = $("recording");
    if (audio) {
      audio.src = CONFIG.recordingPath;
      audio.play().catch(() => {
        printLine("AUDIO NEEDS A USER CLICK OR A VALID RECORDING FILE.", "system");
      });
    }
    return;
  }

  const alreadyUnlocked = Object.entries(FILES).filter(([name, file]) =>
    file.secret && String(file.secret).trim().toUpperCase() === key && decryptedFiles.has(name)
  );
  if (alreadyUnlocked.length) {
    printLine("FILE ALREADY DECRYPTED.", "system");
    alreadyUnlocked.forEach(([name]) => printLine(name));
    return;
  }

  await logActivity("decrypt_failed", {});
  printLine("DECRYPTION FAILED // INVALID KEY", "error");
}

/* ============================= LOGIN ===================================== */
const ACCOUNTS = {
  player: CONFIG.playerEmail,
  admin: CONFIG.adminEmail
};

function showTerminal() {
  setScreen("terminal-screen");
  if ($("system-status")) $("system-status").textContent = "CARRIER OK";
  if ($("session-label")) $("session-label").textContent = "SESSION: " + String(currentRole).toUpperCase();
  if ($("prompt")) $("prompt").textContent = isAdmin() ? "OPERATOR@ARCHIVE:\\>" : "GUEST@ARCHIVE:\\>";
  printLines(INTRO_TEXT, "system");
  $("command-input")?.focus();
}

async function login() {
  const accessKey = $("access-key")?.value.trim() || "";
  const errorBox = $("login-error");
  const button = $("login-button");

  if (!accessKey) {
    if (errorBox) errorBox.textContent = "ENTER ACCESS KEY.";
    $("access-key")?.focus();
    return;
  }
  if (!db) {
    if (errorBox) errorBox.textContent = "CONNECTION ERROR: SUPABASE IS NOT CONFIGURED.";
    return;
  }

  if (button) button.disabled = true;
  if (errorBox) errorBox.textContent = "VERIFYING IDENTITY ....";

  try {
    let result = await db.auth.signInWithPassword({ email: ACCOUNTS.player, password: accessKey });
    let role = "player";
    if (result.error) {
      result = await db.auth.signInWithPassword({ email: ACCOUNTS.admin, password: accessKey });
      role = "admin";
    }
    if (result.error || !result.data?.user) {
      if (errorBox) errorBox.textContent = "ACCESS DENIED. CHECK THE KEY.";
      return;
    }

    currentUser = result.data.user;
    currentRole = role;
    currentNickname = role === "player" ? CONFIG.playerNickname : "Operator";
    finaleUnlocked = false;
    redactionsUnlocked = false;
    decryptedFiles.clear();
    endingRunning = false;
    if ($("access-key")) $("access-key").value = "";
    if (errorBox) errorBox.textContent = "";

    await loadArchiveClock();
    showTerminal();
    await logActivity("login", { role });
    if (isAdmin()) await startOperatorMonitor();
    subscribeFinaleControl();
  } catch (error) {
    console.error("Authentication error:", error);
    if (errorBox) errorBox.textContent = "CONNECTION ERROR. TRY AGAIN.";
  } finally {
    if (button) button.disabled = false;
  }
}

/* ============================== LOGOUT =================================== */
async function removeChannel(channel) {
  if (!db || !channel) return;
  try { await db.removeChannel(channel); } catch (error) { console.warn(error); }
}

async function logout() {
  await logActivity("logout", {});
  await removeChannel(chatChannel); chatChannel = null;
  await removeChannel(clockChannel); clockChannel = null;
  await removeChannel(activityChannel); activityChannel = null;
  await removeChannel(finaleChannel); finaleChannel = null;
  await removeChannel(finaleControlChannel); finaleControlChannel = null;
  if (db) await db.auth.signOut();

  currentUser = null;
  currentRole = null;
  currentNickname = CONFIG.playerNickname;
  finaleUnlocked = false;
  redactionsUnlocked = false;
  decryptedFiles.clear();
  finaleStarted = false;
  finaleOpening = false;
  if ($("session-label")) $("session-label").textContent = "SESSION: NONE";
  if ($("system-status")) $("system-status").textContent = "NO CARRIER";
  if ($("access-key")) $("access-key").value = "";
  clearOutput();
  if ($("login-error")) $("login-error").textContent = "";
  hide("ending-screen");
  setScreen("login-screen");
}

/* ============================== COMMANDS ================================= */
async function runCommand(raw) {
  const command = String(raw || "").trim();
  if (!command) return;

  const actor = isAdmin() ? "OPERATOR" : "GUEST";
  printLine(actor + "@ARCHIVE:\\> " + command);

  const firstSpace = command.indexOf(" ");
  const action = (firstSpace < 0 ? command : command.slice(0, firstSpace)).toUpperCase();
  const arg = firstSpace < 0 ? "" : command.slice(firstSpace + 1).trim();

  await logActivity("command", {
    command: action,
    argument: action === "DECRYPT" ? "[KEY OMITTED]" : arg
  });

  switch (action) {
    case "HELP":
      printLines([
        " ",
        "AVAILABLE COMMANDS",
        "........................................",
        "HELP              / show this list",
        "CLEAR             / clear terminal",
        "STATUS            / inspect system status",
        "LOGOUT            / close session",
        "LS                / list visible archive files",
        "CAT [file]        / read an archive file",
        "DECRYPT [key]     / decrypt protected files",
        "ECHO [message]    / transmit a message",
        "CHAT              / open public message board",
        "TIME              / inspect archive clock",
        "FINALE            / -redact-open private channel-redact-",
        " "
      ], "system");
      break;

    case "CLEAR":
      clearOutput();
      break;

    case "ECHO": {
      if (!arg) {
        printLine("USAGE: ECHO [MESSAGE]", "error");
        break;
      }
      printLine(arg);
      await logActivity("echo", { text: arg });
      if (/^my\s+finale\s+is\s+.+$/i.test(arg)) {
        finaleUnlocked = true;
        printLine(" ");
        printLine("//// PRIVATE CHANNEL DETECTED ////", "glitch");
        printLine("TYPE FINALE TO ESTABLISH CONNECTION.", "system");
        printLine(" ");
        await logActivity("finale_unlocked", { trigger: "ECHO" });
      }
      break;
    }

    case "STATUS":
      printLines([
        " ",
        "SYSTEM STATUS",
        "........................................",
        "CARRIER ............ CONNECTED",
        "ARCHIVE ............ PARTIAL",
        "PUBLIC BOARD ....... AVAILABLE",
        "PRIVATE CHANNEL .... " + (finaleUnlocked ? "DETECTED" : "NOT FOUND"),
        "IDENTITY ........... " + String(currentRole).toUpperCase(),
        " "
      ], "system");
      break;

    case "LOGOUT":
      await logout();
      break;

    case "LS":
      listFiles();
      break;

    case "CAT":
      await readFile(arg);
      break;

    case "DECRYPT":
      await decrypt(arg);
      break;

    case "CHAT":
      await openForum();
      break;

    case "TIME":
      printLine("ARCHIVE CLOCK: " + formatArchiveClock(), "system");
      if (isAdmin()) await changeArchiveClock();
      break;

    case "FINALE":
      if (!finaleUnlocked && !isAdmin()) {
        printLine("ERROR: PRIVATE CHANNEL NOT FOUND.", "error");
      } else {
        if (isAdmin()) finaleUnlocked = true;
        await openFinale();
      }
      break;

    default:
      printLine("UNKNOWN COMMAND: " + action, "error");
      printLine("TYPE HELP FOR AVAILABLE COMMANDS.", "system");
  }
}

/* ============================== FORUM ==================================== */
function setPersonaOptions() {
  const nicknameLabel = document.querySelector('label[for="forum-nickname"]');
  const personaLabel = document.querySelector('label[for="forum-persona"]');
  const nicknameInput = $("forum-nickname");
  const personaSelect = $("forum-persona");
  if (!nicknameInput || !personaSelect) return;

  if (!isAdmin()) {
    currentNickname = CONFIG.playerNickname;
    if (nicknameLabel) nicknameLabel.style.display = "none";
    nicknameInput.style.display = "none";
    if (personaLabel) personaLabel.style.display = "none";
    personaSelect.style.display = "none";
    nicknameInput.value = CONFIG.playerNickname;
    nicknameInput.disabled = true;
    return;
  }

  if (nicknameLabel) nicknameLabel.style.display = "";
  nicknameInput.style.display = "";
  if (personaLabel) personaLabel.style.display = "";
  personaSelect.style.display = "";
  nicknameInput.disabled = false;
  personaSelect.replaceChildren();

  const none = document.createElement("option");
  none.value = "";
  none.textContent = "No label";
  personaSelect.appendChild(none);
  (FORUM_PERSONAS.admin || ["Moderator"]).forEach(name => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    personaSelect.appendChild(option);
  });
  personaSelect.value = "";
  nicknameInput.value = currentNickname || "Operator";
}

function renderPost(post) {
  const root = document.createElement("article");
  root.className = "post";
  const head = document.createElement("div");
  head.className = "post-head";
  const displayedDate = post.archive_created_at
    ? new Date(post.archive_created_at).toLocaleString("en-GB", { timeZone: "UTC", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false })
    : formatArchiveTimestamp(post.created_at);
  const prefix = document.createElement("span");
  prefix.textContent = ".... ";
  const nickname = document.createElement("span");
  nickname.className = "post-nickname";
  const suffix = document.createElement("span");
  suffix.textContent = " / " + displayedDate;
  head.append(prefix, nickname, suffix);
  const body = document.createElement("div");
  body.className = "post-body";
  root.append(head, body);
  renderMarkedText(nickname, post.nickname, { animate: true }).catch(console.error);
  renderMarkedText(body, post.content, { animate: true }).catch(console.error);
  $("forum-messages").appendChild(root);
  $("forum-messages").scrollTop = $("forum-messages").scrollHeight;
}

async function refreshForumMessages() {
  if (!db) return;
  const { data, error } = await db.from("messages")
    .select("id,nickname,content,created_at,archive_created_at")
    .order("archive_created_at", { ascending: true })
    .limit(150);
  $("forum-messages").replaceChildren();
  if (error) {
    console.error("Forum load error:", error);
    renderPost({ nickname: "SYSTEM", content: "Could not load messages: " + error.message, created_at: new Date().toISOString() });
    return;
  }
  (data || []).forEach(renderPost);
}

async function openForum() {
  if (!db || !currentUser) {
    printLine("CHAT SERVICE NOT CONFIGURED.", "error");
    return;
  }
  setScreen("forum-screen");
  setPersonaOptions();
  $("forum-messages")?.replaceChildren();
  await loadArchiveClock();
  await refreshForumMessages();

  if (!chatChannel) {
    chatChannel = db.channel("archive-forum")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages" }, payload => {
        if ($("forum-screen") && !$("forum-screen").classList.contains("hidden")) renderPost(payload.new);
      })
      .subscribe(status => {
        if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") console.error("Forum channel:", status);
      });
  }

  if (!clockChannel) {
    clockChannel = db.channel("archive-clock")
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "terminal_settings", filter: "id=eq.1" }, async () => {
        await loadArchiveClock();
        if ($("forum-screen") && !$("forum-screen").classList.contains("hidden")) await refreshForumMessages();
      })
      .subscribe();
  }
}

async function sendForumPost() {
  if (!db || !currentUser) return;
  const content = $("forum-input")?.value.trim() || "";
  if (!content) return;
  const nickname = isAdmin()
    ? ($("forum-nickname")?.value.trim().slice(0, 24) || "Operator")
    : CONFIG.playerNickname;
  const persona = isAdmin() ? ($("forum-persona")?.value || "") : "";
  const postNickname = isAdmin() ? nickname + (persona ? " (" + persona + ")" : "") : CONFIG.playerNickname;
  const sendButton = $("forum-send");
  if (sendButton) sendButton.disabled = true;
  try {
    const { error } = await db.from("messages").insert({
      user_id: currentUser.id, nickname: postNickname, content
    });
    if (error) {
      console.error("Forum send error:", error);
      window.alert("Message could not be sent: " + error.message);
      return;
    }
    $("forum-input").value = "";
    await logActivity("forum_message", { nickname: postNickname, content });
  } finally {
    if (sendButton) sendButton.disabled = false;
  }
}

/* ======================== FINALE UI / LIVE CHAT ========================== */
function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function ensureFinaleUI() {
  let screen = $("finale-screen");
  if (!screen) {
    screen = makeElement("section");
    screen.id = "finale-screen";
    screen.className = "hidden";
    document.body.appendChild(screen);
  }
  screen.classList.add("archive-finale-screen");
  screen.replaceChildren();

  const shell = makeElement("div", "archive-finale-shell");
  shell.appendChild(makeElement("div", "archive-finale-title", "//// PRIVATE CHANNEL ////"));

  const story = makeElement("div");
  story.id = "finale-output";
  shell.appendChild(story);

  const chat = makeElement("section");
  chat.id = "finale-chat";
  chat.className = "hidden";

  const messages = makeElement("div");
  messages.id = "finale-chat-messages";
  chat.appendChild(messages);

  const adminControls = makeElement("div");
  adminControls.id = "finale-admin-controls";
  adminControls.className = "hidden";
  adminControls.appendChild(makeElement("label", "", "SPEAK AS:"));
  const entityNameInput = makeElement("input");
  entityNameInput.id = "finale-entity-name";
  entityNameInput.type = "text";
  entityNameInput.maxLength = 80;
  entityNameInput.autocomplete = "off";
  entityNameInput.value = currentEntityName;
  entityNameInput.placeholder = "Enter entity name (markers allowed)...";
  entityNameInput.setAttribute("aria-label", "Entity display name");
  adminControls.appendChild(entityNameInput);
  chat.appendChild(adminControls);

  const form = makeElement("form");
  form.id = "finale-chat-form";
  const input = makeElement("input");
  input.id = "finale-chat-input";
  input.type = "text";
  input.maxLength = 4000;
  input.autocomplete = "off";
  input.placeholder = "Transmit a message...";
  const send = makeElement("button", "archive-ui-button", "SEND");
  send.type = "submit";
  send.id = "finale-chat-send";
  form.append(input, send);
  chat.appendChild(form);
  shell.appendChild(chat);

  const actions = makeElement("div", "archive-finale-actions");
  const finish = makeElement("button", "archive-ui-button hidden", "END CONVERSATION");
  finish.type = "button";
  finish.id = "finale-finish";
  actions.appendChild(finish);
  const back = makeElement("button", "archive-ui-button", "RETURN TO TERMINAL");
  back.type = "button";
  back.id = "finale-back";
  actions.appendChild(back);
  shell.appendChild(actions);
  screen.appendChild(shell);

  let ending = $("ending-screen");
  if (!ending) {
    ending = makeElement("section");
    ending.id = "ending-screen";
    ending.className = "hidden";
    const text = makeElement("div");
    text.id = "ending-text";
    ending.appendChild(text);
    document.body.appendChild(ending);
  }
}

function renderFinaleMessage(message) {
  const id = String(message.id);
  if (renderedFinaleMessageIds.has(id)) return;
  renderedFinaleMessageIds.add(id);

  const root = makeElement("article", "finale-message " + (message.sender_role === "entity" ? "entity-message" : "player-message"));
  const name = makeElement("div", "finale-message-name");
  const body = makeElement("div", "finale-message-content");
  const time = makeElement("div", "finale-message-time", formatArchiveTimestamp(message.created_at));
  root.append(name, body, time);
  $("finale-chat-messages").appendChild(root);
  renderMarkedText(name, message.sender_name, { animate: true }).catch(console.error);
  renderMarkedText(body, message.content, { animate: true }).catch(console.error);
  $("finale-chat-messages").scrollTop = $("finale-chat-messages").scrollHeight;
}

async function loadFinaleMessages() {
  if (!db) return;
  const { data, error } = await db.from("finale_messages")
    .select("id,user_id,sender_name,sender_role,content,created_at")
    .order("created_at", { ascending: true })
    .limit(CONFIG.finaleHistoryLimit);
  if (error) {
    console.error("Could not load finale messages:", error.message);
    printLine("FINAL CHANNEL HISTORY UNAVAILABLE.", "error");
    return;
  }
  $("finale-chat-messages").replaceChildren();
  renderedFinaleMessageIds.clear();
  (data || []).forEach(renderFinaleMessage);
}

function startFinaleRealtime() {
  if (!db || finaleChannel) return;
  finaleChannel = db.channel("finale-live-chat")
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "finale_messages" }, payload => {
      if ($("finale-screen") && !$("finale-screen").classList.contains("hidden")) renderFinaleMessage(payload.new);
    })
    .subscribe(status => {
      if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") console.error("Finale chat channel:", status);
    });
}

function subscribeFinaleControl() {
  if (!db || finaleControlChannel) return;
  finaleControlChannel = db.channel("finale-control-sync")
    .on("postgres_changes", { event: "UPDATE", schema: "public", table: "finale_control", filter: "id=eq.1" }, payload => {
      if (payload.new.status === "ending") playEndingSequence();
    })
    .subscribe(status => {
      if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") console.error("Finale control channel:", status);
    });
}

async function startFinaleSession() {
  if (!isAdmin() || !db) return;
  const { error } = await db.from("finale_control").update({
    status: "active", updated_at: new Date().toISOString()
  }).eq("id", 1);
  if (error) console.error("Could not activate finale session:", error.message);
}

async function openFinale() {
  if (!db || !currentUser) {
    printLine("FINAL CHANNEL SERVICE NOT CONFIGURED.", "error");
    return;
  }
  if (finaleOpening) return;
  finaleOpening = true;
  endingRunning = false;
  hide("ending-screen");
  const endingText = $("ending-text");
  if (endingText) {
    endingText.classList.remove("fade-out");
    endingText.replaceChildren();
  }

  if (isAdmin()) await startFinaleSession();
  setScreen("finale-screen");
  $("finale-output").replaceChildren();
  hide("finale-chat");
  hide("finale-finish");
  renderedFinaleMessageIds.clear();

  try {
    // The conversation starts immediately. The story text from FINALE_LINES
    // is deliberately held back until the admin ends the conversation.
    show("finale-chat");
    if (isAdmin()) {
      show("finale-admin-controls");
      show("finale-finish");
    } else {
      hide("finale-admin-controls");
    }

    await loadFinaleMessages();
    startFinaleRealtime();
    subscribeFinaleControl();
    await logActivity("finale_opened", {});
    $("finale-chat-input")?.focus();
    finaleStarted = true;
  } finally {
    finaleOpening = false;
  }
}

async function sendFinaleMessage(event) {
  event.preventDefault();
  if (!db || !currentUser) return;
  const input = $("finale-chat-input");
  const sendButton = $("finale-chat-send");
  const content = input?.value.trim() || "";
  if (!content) return;

  const entityMode = isAdmin();
  let senderName = currentNickname;
  if (entityMode) {
    const nameInput = $("finale-entity-name");
    senderName = (nameInput?.value || "ENTITY").trim().slice(0, 80) || "ENTITY";
    currentEntityName = senderName;
  }
  const row = {
    user_id: currentUser.id,
    sender_name: senderName,
    sender_role: entityMode ? "entity" : "player",
    content
  };

  if (sendButton) sendButton.disabled = true;
  try {
    const { error } = await db.from("finale_messages").insert(row);
    if (error) {
      console.error("Finale message send failed:", error);
      printLine("MESSAGE TRANSMISSION FAILED: " + error.message, "error");
      return;
    }
    input.value = "";
    await logActivity("finale_message", { sender: senderName, content });
  } finally {
    if (sendButton) sendButton.disabled = false;
  }
}

/* ============================= ENDING ==================================== */
async function playEndingSequence() {
  if (endingRunning) return;
  endingRunning = true;

  ["login-screen", "terminal-screen", "forum-screen", "finale-screen"].forEach(hide);
  const screen = $("ending-screen");
  const text = $("ending-text");
  if (!screen || !text) {
    console.error("Ending UI is missing.");
    endingRunning = false;
    return;
  }

  screen.classList.remove("hidden");
  screen.style.background = "#000";
  text.classList.remove("fade-out");
  text.replaceChildren();

  const lines = ENDING_LINES.filter(line => String(line).trim().length > 0);
  for (let index = 0; index < lines.length; index++) {
    text.replaceChildren();
    await renderMarkedText(text, lines[index], { animate: true });
    if (index < lines.length - 1) {
      await sleep(CONFIG.endingLineDuration);
    }
  }

  // Last sentence remains visible while fading for the full 20 seconds.
  text.classList.add("fade-out");
  await sleep(CONFIG.endingFinalFadeDuration);
  text.replaceChildren();
  screen.style.background = "#000";
  screen.classList.add("power-off");
  await logActivity("ending_power_off", {});
  // The page stays black until refresh. After refresh, login is available again.
}

async function finishFinale() {
  if (!isAdmin() || !db || endingRunning) return;
  const button = $("finale-finish");
  if (button) button.disabled = true;
  const { error } = await db.from("finale_control").update({
    status: "ending", updated_at: new Date().toISOString()
  }).eq("id", 1);

  if (error) {
    console.error("Could not end finale:", error.message);
    printLine("FAILED TO TERMINATE CONNECTION: " + error.message, "error");
    if (button) button.disabled = false;
    return;
  }
  await logActivity("finale_ended", {});
  // Start locally immediately; Realtime starts it on the player's browser.
  playEndingSequence();
}

/* ============================== INITIALIZE =============================== */
function validateFileConfiguration() {
  Object.entries(FILES).forEach(([name, file]) => {
    if (file.visible === false && !file.secret) {
      console.warn(`Archive file ${name} is hidden but has no secret key; it cannot be discovered with DECRYPT.`);
    }
    if (!Array.isArray(file.content)) {
      console.error(`Archive file ${name} has no content array.`);
    }
  });
}

function initArchiveTerminal() {
  injectArchiveStyles();
  ensureFinaleUI();
  validateFileConfiguration();

  if (!$("login-screen")) {
    console.error("Archive Terminal: missing base HTML element #login-screen.");
  }

  $("login-button")?.addEventListener("click", login);
  $("access-key")?.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      login();
    }
  });

  $("command-form")?.addEventListener("submit", async event => {
    event.preventDefault();
    if (commandBusy) return;
    const input = $("command-input");
    const value = input?.value || "";
    if (input) input.value = "";
    commandBusy = true;
    if (input) input.disabled = true;
    try {
      await runCommand(value);
    } catch (error) {
      console.error("Command failed:", error);
      printLine("COMMAND EXECUTION ERROR.", "error");
    } finally {
      commandBusy = false;
      if (input) {
        input.disabled = false;
        input.focus();
      }
    }
  });

  $("forum-close")?.addEventListener("click", () => {
    setScreen("terminal-screen");
    $("command-input")?.focus();
  });
  $("forum-send")?.addEventListener("click", sendForumPost);
  $("forum-input")?.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendForumPost();
    }
  });

  $("finale-chat-form")?.addEventListener("submit", sendFinaleMessage);
  $("finale-entity-name")?.addEventListener("input", event => {
    currentEntityName = event.target.value.slice(0, 80);
  });
  $("finale-finish")?.addEventListener("click", finishFinale);
  $("finale-back")?.addEventListener("click", () => {
    setScreen("terminal-screen");
    $("command-input")?.focus();
  });

  if (!db) {
    console.warn("Supabase is not ready. Check the Supabase script tag and CONFIG values.");
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initArchiveTerminal, { once: true });
} else {
  initArchiveTerminal();
}
