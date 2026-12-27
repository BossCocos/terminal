/* =========================================================
   ARCHIVE TERMINAL - QUICK CONFIGURATION
   ---------------------------------------------------------
   1) Create two Supabase Auth users.
   2) Set each user's password to the full access key you give them.
   3) Put their email addresses below.
   4) Paste your Supabase URL and anon/public key.
   Never put a Supabase service_role key in this file.
========================================================= */

const CONFIG = {
  supabaseUrl: "https://qqgkskvjjctwsvubtgzk.supabase.co",
  supabaseAnonKey: "sb_publishable_mYvkOUuYUhbCqm_SbV5YOg_xLKmTw4w",

  // Access keys are NOT stored here. The prefix selects the Supabase account.
  // Example player key: PLAYER-your-secret-key
  // Example admin key:  ENTITY-your-private-key
  playerEmail: "player@example.com", // Must match the PLAYER user in Supabase Auth
  adminEmail: "booscocos2@gmail.com",
  playerNickname: "Noa_6854",
  initialArchiveTime: "2019-06-14T21:43:00.000Z",

  decryptCode: "CHANGE_THIS_DECRYPT_CODE",
  recordingPath: "assets/audio/recording.mp3"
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

// Add / edit your story files here.
// Use glitch: true to apply the animated corrupted-text effect.
const FILES = {
  "readme.txt": {
    glitch: false,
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
  "interview.txt": {
    glitch: false,
    content: [
      "BEGIN LOG",
      "River:-slow- —mic on…there we go. This is for my file?-slow-",
      "Overseer-B:-slow- Yeah, just describe yourself and your work.-slow-",
      "River:-slow- It's not all that big a deal.-slow-",
      "Overseer-B:-slow- Only about sixty-three percent of our database.-slow-",
      "River: [Laughs]-slow- It's just infrastructure. I'm glad I can still help.-slow-",
      "Overseer-B:-slow- That's right, too… Are you, you know, feeling okay? After 404?-slow-",
      "-wait:2000--slow-...-slow-",
      "River:-slow- Don't tell anyone. [Laughs] I mean, other than whoever bothers to read my file.-slow-",
      "Overseer-B:-slow- I won't.-slow-",
      "River:-wait:2000--slow- [Pause.] I… I don't know. I feel strange. Disconnected, I guess. It's nice being able to take a look at the data I'm working with, but I can't help but feel like it's starting to…-slow-",
      "-wait:2000--slow-...-slow-",
      "River:-slow- …no, no, I'm okay. I'm okay. I have to keep looking into this. I feel like I'm just on the verge of something big, you know? Something that'll save lives. I have to keep at it just a little longer. I can't let it=pink=—her—=pink=-slow-",
      "[the room wavers.]",
      "-wait:2000--slow-...-slow-",
      "River:-slow- …gh. Sorry. It's fine.-slow-",
      "Overseer-B:-slow- [Hushed] Just… take care of yourself, okay?-slow-",
      "River:-slow- Yeah. Thanks, -redact-Kat-redact-.-slow-",
      "-slow-[Both laugh weakly.]-slow-",
      "END LOG"
    ]
  },

  "incident_04.log": {
    glitch: true,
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
  

  "draft_unsent.txt": {
    glitch: false,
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

// The forum is separate from the Entity finale.
// Signature is the author's name; POST AS adds an optional role in parentheses.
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

const $ = (id) => document.getElementById(id);
const supabaseReady =
  CONFIG.supabaseUrl.startsWith("https://") &&
  CONFIG.supabaseAnonKey.length > 20 &&
  window.supabase;

const db = supabaseReady
  ? window.supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabaseAnonKey)
  : null;

let currentUser = null;
let currentRole = null;
let currentNickname = CONFIG.playerNickname || "Noa_6854";
let finaleUnlocked = false;

function show(id) { $(id).classList.remove("hidden"); }
function hide(id) { $(id).classList.add("hidden"); }



/* =========================================================
   ARCHIVE TEXT ENGINE v2
   Recursive parser + stacked effects + typewriter
   ========================================================= */

let redactionsUnlocked = false;

const sleep = ms =>
  new Promise(resolve => setTimeout(resolve, ms));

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

const CORRUPT_CHARS =
  "█⟁▓⛧▒⍟░※☢ ⌘☣▄☠▀⚠▌⛓▐⌬";

const MARKER_PATTERN =
  /-wait:\d+-|-(?:glitch|jitter|corrupt|redact|hide|flip|shake|blink|big|slow|fast)-|=(?:red|pink|yellow|white|dim)=|\*|_|~/g;

/* =========================================================
   1. RECURSIVE MARKER PARSER
   ========================================================= */

function parseMarkedText(source) {
  source = String(source ?? "");

  const result = [];
  let position = 0;

  while (position < source.length) {
    MARKER_PATTERN.lastIndex = position;

    const match = MARKER_PATTERN.exec(source);

    if (!match) {
      result.push({
        type: "text",
        value: source.slice(position)
      });
      break;
    }

    const start = match.index;
    const marker = match[0];

    if (start > position) {
      result.push({
        type: "text",
        value: source.slice(position, start)
      });
    }

    position = start + marker.length;

    // Pause marker
    if (marker.startsWith("-wait:")) {
      result.push({
        type: "wait",
        value: Number(marker.match(/\d+/)[0])
      });
      continue;
    }

    let name;
    let closing;

    if (marker.startsWith("=")) {
      name = marker.slice(1, -1);
      closing = marker;
    } else if (marker === "*" || marker === "_" || marker === "~") {
      name = marker === "*" ? "bold" :
             marker === "_" ? "italic" : "strike";
      closing = marker;
    } else {
      name = marker.slice(1, -1);
      closing = marker;
    }

    const end = source.indexOf(closing, position);

    // Unclosed marker: display it as normal text.
    if (end === -1) {
      result.push({
        type: "text",
        value: marker
      });
      continue;
    }

    const inner = source.slice(position, end);

    result.push({
      type: "group",
      name,
      children: parseMarkedText(inner)
    });

    position = end + closing.length;
  }

  return result;
}

/* =========================================================
   2. TEXT RENDERER
   ========================================================= */

function getCharacters(text) {
  if (typeof Intl.Segmenter === "function") {
    const segmenter = new Intl.Segmenter(undefined, {
      granularity: "grapheme"
    });

    return [...segmenter.segment(text)].map(x => x.segment);
  }

  return Array.from(text);
}

async function renderTextNodes(parent, nodes, options = {}) {
  const delay = options.delay ?? 0;
  const animate = options.animate !== false;

  for (const node of nodes) {

    // Ordinary text
    if (node.type === "text") {
      if (!delay || !animate) {
        parent.appendChild(
          document.createTextNode(node.value)
        );
      } else {
        for (const character of getCharacters(node.value)) {
          parent.appendChild(
            document.createTextNode(character)
          );

          await sleep(delay);
        }
      }

      continue;
    }

    // Pause
    if (node.type === "wait") {
      if (animate) {
        await sleep(Math.min(node.value, 30000));
      }
      continue;
    }

    if (node.type !== "group") continue;

    const element = document.createElement("span");
    const name = node.name;

    let childOptions = { ...options };

    // Speed controls
    if (name === "slow") {
      childOptions.delay = 90;
    }

    if (name === "fast") {
      childOptions.delay = 0;
    }

    // Colors
    if (COLOR_CLASSES[name]) {
      element.classList.add(COLOR_CLASSES[name]);
    }

    // Effects
    if (EFFECT_CLASSES[name]) {
      element.classList.add(EFFECT_CLASSES[name]);
    }

    // Typography
    if (name === "bold") {
      element.classList.add("fx-bold");
    }

    if (name === "italic") {
      element.classList.add("fx-italic");
    }

    if (name === "strike") {
      element.classList.add("fx-strike");
    }

    // Redaction: never reveal on hover.
    if (
      (name === "redact" || name === "hide") &&
      !redactionsUnlocked
    ) {
      element.classList.add("fx-redact");
      element.setAttribute("aria-label", "CLASSIFIED");
      element.dataset.classified = "true";
    }

    parent.appendChild(element);

    // Recursively render children.
    await renderTextNodes(
      element,
      node.children,
      childOptions
    );

    // Set glitch pseudo-element content.
    if (name === "glitch") {
      element.dataset.text = element.textContent;
    }

    // Start continuous corruption after rendering.
    if (name === "corrupt") {
      startCorruption(element);
    }
  }
}

function startCorruption(element) {
  const walker = document.createTreeWalker(
    element,
    NodeFilter.SHOW_TEXT
  );

  const textNodes = [];

  while (walker.nextNode()) {
    textNodes.push({
      node: walker.currentNode,
      original: walker.currentNode.nodeValue
    });
  }

  function corrupt() {
    if (!element.isConnected) {
      clearInterval(element._corruptTimer);
      return;
    }

    textNodes.forEach(item => {
      item.node.nodeValue = getCharacters(item.original)
        .map(character => {
          if (/\s/.test(character)) return character;

          return CORRUPT_CHARS[
            Math.floor(Math.random() * CORRUPT_CHARS.length)
          ];
        })
        .join("");
    });
  }

  corrupt();

  element._corruptTimer = setInterval(corrupt, 100);
}

/* =========================================================
   3. PUBLIC RENDER FUNCTION
   ========================================================= */

async function renderMarkedText(container, text, options = {}) {
  const nodes = parseMarkedText(text);

  await renderTextNodes(container, nodes, {
    animate: options.animate !== false,
    delay: options.delay ?? 0
  });
}

/* =========================================================
   4. REAL-TIME CORRUPTION
   ========================================================= */

function startCorruption(element) {
  const original = element.textContent;

  if (!original) return;

  const corrupt = () => {
    if (!element.isConnected) return;

    element.textContent = getCharacters(original)
      .map(character => {
        if (/\s/.test(character)) return character;

        return CORRUPT_CHARS[
          Math.floor(Math.random() * CORRUPT_CHARS.length)
        ];
      })
      .join("");
  };

  corrupt();

  element._corruptTimer = setInterval(
    corrupt,
    90 + Math.random() * 100
  );
}

/* =========================================================
   5. DECRYPT REDACTIONS
   ========================================================= */

function unlockRedactions() {
  redactionsUnlocked = true;

  document.querySelectorAll(".fx-redact").forEach(element => {
    element.classList.remove("fx-redact");
    element.removeAttribute("aria-label");
    delete element.dataset.classified;
  });
}

function printLine(text = "", type = "") {
  const node = document.createElement("div");
  node.className = "output-line " + type;

  $("output").appendChild(node);

  renderMarkedText(node, text, {
    animate: true,
    delay: 0
  });

  $("output").scrollTop = $("output").scrollHeight;
}

function printLines(lines, type = "") {
  lines.forEach(line => printLine(line, type));
}

function clearOutput() { $("output").replaceChildren(); }

function setScreen(screen) {
  ["login-screen", "terminal-screen", "forum-screen", "finale-screen"]
    .forEach(id => hide(id));
  show(screen);
}

function showTerminal() {
  setScreen("terminal-screen");
  $("system-status").textContent = "CARRIER OK";
  $("session-label").textContent = "SESSION: " + currentRole.toUpperCase();
  $("prompt").textContent = currentRole === "admin"
    ? "OPERATOR@ARCHIVE:\\>"
    : "GUEST@ARCHIVE:\\>";
  printLines(INTRO_TEXT, "system");
  $("command-input").focus();
}


const ACCOUNTS = {
  player: CONFIG.playerEmail,
  admin: CONFIG.adminEmail
};

async function login() {
  const accessKey = $("access-key").value.trim();
  const errorBox = $("login-error");
  const button = $("login-button");

  if (!accessKey) {
    errorBox.textContent = "ENTER ACCESS KEY.";
    $("access-key").focus();
    return;
  }

  if (!db) {
    errorBox.textContent = "CONNECTION ERROR: SUPABASE IS NOT CONFIGURED.";
    return;
  }

  button.disabled = true;
  errorBox.textContent = "VERIFYING IDENTITY ....";

  try {
    let result = await db.auth.signInWithPassword({
      email: ACCOUNTS.player,
      password: accessKey
    });
    let role = "player";

    if (result.error) {
      result = await db.auth.signInWithPassword({
        email: ACCOUNTS.admin,
        password: accessKey
      });
      role = "admin";
    }

    if (result.error || !result.data?.user) {
      errorBox.textContent = "ACCESS DENIED. CHECK THE KEY.";
      return;
    }

    currentUser = result.data.user;
    currentRole = role;
    currentNickname = role === "player" ? CONFIG.playerNickname : "Operator";

    $("access-key").value = "";
    errorBox.textContent = "";
    await loadArchiveClock();
    showTerminal();
  } catch (error) {
    console.error("Authentication error:", error);
    errorBox.textContent = "CONNECTION ERROR. TRY AGAIN.";
  } finally {
    button.disabled = false;
  }
}

$("login-button").addEventListener("click", login);
$("access-key").addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    login();
  }
});

// Archive clock: real Supabase timestamps remain untouched.
// Only the date displayed in the forum is shifted to the fictional archive clock.
let archiveClock = {
  archive_time: CONFIG.initialArchiveTime,
  real_anchor: new Date().toISOString()
};
let chatChannel = null;
let clockChannel = null;

async function loadArchiveClock() {
  if (!db) return;

  const { data, error } = await db
    .from("terminal_settings")
    .select("archive_time,real_anchor")
    .eq("id", 1)
    .maybeSingle();

  if (error) {
    console.warn("Could not load archive clock; using local default:", error.message);
    return;
  }

  if (data) archiveClock = data;
}

function getArchiveTimestamp(realTimestamp) {
  const realMessageTime = new Date(realTimestamp || Date.now()).getTime();
  const archiveBase = new Date(archiveClock.archive_time).getTime();
  const realBase = new Date(archiveClock.real_anchor).getTime();
  const shifted = new Date(archiveBase + (realMessageTime - realBase));

  return shifted.toLocaleString("en-GB", {
    timeZone: "UTC",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
}

function formatArchiveClock() {
  return getArchiveTimestamp(new Date().toISOString());
}

async function changeArchiveClock() {
  if (currentRole !== "admin") {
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
  const utcDate = new Date(Date.UTC(
    Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute)
  ));

  if (
    utcDate.getUTCFullYear() !== Number(year) ||
    utcDate.getUTCMonth() !== Number(month) - 1 ||
    utcDate.getUTCDate() !== Number(day) ||
    utcDate.getUTCHours() !== Number(hour) ||
    utcDate.getUTCMinutes() !== Number(minute)
  ) {
    printLine("INVALID DATE OR TIME.", "error");
    return;
  }

  const now = new Date().toISOString();
  const { error } = await db
    .from("terminal_settings")
    .update({
      archive_time: utcDate.toISOString(),
      real_anchor: now,
      updated_at: now
    })
    .eq("id", 1);

  if (error) {
    console.error("Archive clock update failed:", error);
    printLine("CLOCK UPDATE FAILED: " + error.message, "error");
    return;
  }

  await loadArchiveClock();
  printLine("ARCHIVE CLOCK UPDATED: " + formatArchiveClock(), "system");
  if (!$("forum-screen").classList.contains("hidden")) {
    await refreshForumMessages();
  }
}

function listFiles() {
  printLine(" ");
  printLine("DIRECTORY: /ARCHIVE/RECOVERED", "system");
  printLine("........................................", "system");
  Object.keys(FILES).forEach(name => printLine(name));
  printLine(" ");
}

function readFile(name) {
  if (!name) return printLine("USAGE: CAT [FILENAME]", "error");
  const file = FILES[name.toLowerCase()];
  if (!file) return printLine("ERROR: FILE NOT FOUND.", "error");
  printLine(" ");
  printLines(file.content, file.glitch ? "glitch" : "");
  printLine(" ");
}

function decrypt(code) {
  if (!code) return printLine("USAGE: DECRYPT [CODE]", "error");
  if (code !== CONFIG.decryptCode) {
    printLine("DECRYPTION FAILED // INVALID KEY", "error");
    return;
  }
  finaleUnlocked = true;
  unlockRedactions();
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
  audio.src = CONFIG.recordingPath;
  audio.play().catch(() => {
    printLine("AUDIO NEEDS A USER CLICK OR A VALID RECORDING FILE.", "system");
  });
}

async function logout() {
  if (db) {
    if (chatChannel) {
      await db.removeChannel(chatChannel);
      chatChannel = null;
    }
    if (clockChannel) {
      await db.removeChannel(clockChannel);
      clockChannel = null;
    }
    await db.auth.signOut();
  }

  currentUser = null;
  currentRole = null;
  currentNickname = CONFIG.playerNickname;
  finaleUnlocked = false;
  $("session-label").textContent = "SESSION: NONE";
  $("system-status").textContent = "NO CARRIER";
  $("access-key").value = "";
  clearOutput();
  $("login-error").textContent = "";
  setScreen("login-screen");
}

function runCommand(raw) {
  const command = raw.trim();
  if (!command) return;
  printLine((currentRole === "admin" ? "OPERATOR" : "GUEST") + "@ARCHIVE:\\> " + command);

  const firstSpace = command.indexOf(" ");
  const action = (firstSpace < 0 ? command : command.slice(0, firstSpace)).toUpperCase();
  const arg = firstSpace < 0 ? "" : command.slice(firstSpace + 1).trim();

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
        "LS                / list archive files",
        "CAT [file]        / read a file",
        "DECRYPT [code]    / recover encrypted archive",
        "CHAT              / open public message board",
        "TIME              / inspect archive clock",
        "FINALE            / -corrupt-do u want to see me?-corrupt-",
        " "
      ], "system");
      break;
    case "CLEAR":
      clearOutput();
      break;
    case "STATUS":
      printLines([
        " ",
        "SYSTEM STATUS",
        "........................................",
        "CARRIER ............ CONNECTED",
        "ARCHIVE ............ PARTIAL",
        "PUBLIC BOARD ....... AVAILABLE",
        "PRIVATE CHANNEL .... " + (finaleUnlocked ? "DETECTED" : "NOT FOUND"),
        "IDENTITY ........... " + currentRole.toUpperCase(),
        " ",
        " "
      ], "system");
      break;
    case "LOGOUT":
      logout();
      break;
    case "LS":
      listFiles();
      break;
    case "CAT":
      readFile(arg);
      break;
    case "DECRYPT":
      decrypt(arg);
      break;
    case "CHAT":
      openForum();
      break;
    case "TIME":
      if (currentRole === "admin") {
        printLine("ARCHIVE CLOCK: " + formatArchiveClock(), "system");
        changeArchiveClock();
      } else {
        printLine("ARCHIVE CLOCK: " + formatArchiveClock(), "system");
      }
      break;
    case "FINALE":
      if (!finaleUnlocked) {
        printLine("ERROR: PRIVATE CHANNEL NOT FOUND.", "error");
      } else {
        openFinale();
      }
      break;
    default:
      printLine("UNKNOWN COMMAND: " + action, "error");
      printLine("TYPE HELP FOR AVAILABLE COMMANDS.", "system");
  }
}

$("command-form").addEventListener("submit", e => {
  e.preventDefault();
  const value = $("command-input").value;
  $("command-input").value = "";
  runCommand(value);
});

function setPersonaOptions() {
  const nicknameLabel = document.querySelector('label[for="forum-nickname"]');
  const personaLabel = document.querySelector('label[for="forum-persona"]');
  const nicknameInput = $("forum-nickname");
  const personaSelect = $("forum-persona");

  if (currentRole === "player") {
    // PLAYER has one fixed public identity; never expose the access key.
    currentNickname = CONFIG.playerNickname;
    nicknameLabel.style.display = "none";
    nicknameInput.style.display = "none";
    personaLabel.style.display = "none";
    personaSelect.style.display = "none";
    nicknameInput.value = CONFIG.playerNickname;
    nicknameInput.disabled = true;
    return;
  }

  nicknameLabel.style.display = "";
  nicknameInput.style.display = "";
  personaLabel.style.display = "";
  personaSelect.style.display = "";
  nicknameInput.disabled = false;

  personaSelect.replaceChildren();

  const noRoleOption = document.createElement("option");
  noRoleOption.value = "";
  noRoleOption.textContent = "No label";
  personaSelect.appendChild(noRoleOption);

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

  const body = document.createElement("div");
  body.className = "post-body";

  renderMarkedText(
    head,
    ".... " + post.nickname + " / " +
    formatMessageDate(post),
    { animate: false }
  );

  renderMarkedText(body, post.content, {
    animate: true
  });

  root.append(head, body);
  $("forum-messages").appendChild(root);
  $("forum-messages").scrollTop =
    $("forum-messages").scrollHeight;
}


async function refreshForumMessages() {
  const { data, error } = await db
    .from("messages")
    .select("id,nickname,content,created_at,archive_created_at")
    .order("archive_created_at", { ascending: true })
    .limit(150);

  $("forum-messages").replaceChildren();

  if (error) {
    console.error("Forum load error:", error);
    renderPost({
      nickname: "SYSTEM",
      content: "Could not load messages: " + error.message,
      created_at: new Date().toISOString()
    });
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
  $("forum-messages").replaceChildren();

  await loadArchiveClock();
  await refreshForumMessages();

  if (!chatChannel) {
    chatChannel = db.channel("archive-forum")
      .on("postgres_changes", {
        event: "INSERT",
        schema: "public",
        table: "messages"
      }, payload => {
        if (!$("forum-screen").classList.contains("hidden")) {
          renderPost(payload.new);
        }
      })
      .subscribe(status => {
        if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          console.error("Forum realtime channel status:", status);
        }
      });
  }

  if (!clockChannel) {
    clockChannel = db.channel("archive-clock")
      .on("postgres_changes", {
        event: "UPDATE",
        schema: "public",
        table: "terminal_settings",
        filter: "id=eq.1"
      }, async () => {
        await loadArchiveClock();
        if (!$("forum-screen").classList.contains("hidden")) {
          await refreshForumMessages();
        }
      })
      .subscribe();
  }
}

$("forum-close").addEventListener("click", () => {
  setScreen("terminal-screen");
  $("command-input").focus();
});

async function sendForumPost() {
  if (!db || !currentUser) return;

  const content = $("forum-input").value.trim();
  if (!content) return;

  const nickname = currentRole === "player"
    ? CONFIG.playerNickname
    : $("forum-nickname").value.trim().slice(0, 24);

  const persona = currentRole === "admin" ? $("forum-persona").value : "";

  if (!nickname) return;

  // Keep the author's Signature first; append the selected role as a suffix.
  const postNickname = currentRole === "admin"
    ? nickname + (persona ? " (" + persona + ")" : "")
    : CONFIG.playerNickname;

  const sendButton = $("forum-send");
  sendButton.disabled = true;

  try {
    const { error } = await db.from("messages").insert({
      user_id: currentUser.id,
      nickname: postNickname,
      content
    });

    if (error) {
      console.error("Forum send error:", error);
      alert("Message could not be sent: " + error.message);
      return;
    }

    $("forum-input").value = "";
  } finally {
    sendButton.disabled = false;
  }
}

$("forum-send").addEventListener("click", sendForumPost);
$("forum-input").addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendForumPost();
  }
});

function openFinale() {
  setScreen("finale-screen");
  $("finale-output").replaceChildren();
  FINALE_LINES.forEach((line, index) => {
    const node = document.createElement("div");
    node.className = "finale-line" + (index > 2 ? " distort" : "");
    renderMarkedText(node, line, {
    animate: true
    });
    $("finale-output").appendChild(node);
  });
  $("finale-input").focus();
}

$("finale-form").addEventListener("submit", e => {
  e.preventDefault();
  const value = $("finale-input").value.trim();
  if (!value) return;
  const line = document.createElement("div");
  line.className = "finale-line";
  line.textContent = "YOU: " + value;
  $("finale-output").appendChild(line);
  $("finale-input").value = "";
  const reply = document.createElement("div");
  reply.className = "finale-line distort";
  renderMarkedText(
    reply,
    "ENTITY: =red=I can hear you.=red=",
    { animate: true }
  );  
  $("finale-output").appendChild(reply);
});

$("finale-back").addEventListener("click", () => {
  setScreen("terminal-screen");
  $("command-input").focus();
});


function formatMessageDate(post) {
  return new Date(
    post.archive_created_at || post.created_at
  ).toLocaleString("en-GB", {
    timeZone: "UTC",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
}