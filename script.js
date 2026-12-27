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
  "",
  "hello?",
  " ",
  "I wondered when you would get here.",
  "you found the parts they left behind.",
  "but you still think this is about what happened to her.",
  " ",
  "there is one thing you were never told.",
  " ",
  "W̷E̷ ̷W̷I̷L̷L̷ ̷M̷E̷E̷T̷ ̷A̷T̷ ̷T̷H̷E̷ ̷E̷N̷D̷",
  "",
  ".... connection unstable ...."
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


// =========================================================
// ARCHIVE TEXT ENGINE — MARKUP + ANIMATIONS
// =========================================================

const TEXT_EFFECTS = {
  glitch: "fx-glitch",
  corrupt: "fx-corrupt",
  redact: "fx-redact",
  hide: "fx-redact",
  flip: "fx-flip",
  shake: "fx-shake",
  blink: "fx-blink",
  big: "fx-big"
};

const TEXT_COLORS = {
  red: "color-red",
  pink: "color-pink",
  yellow: "color-yellow",
  white: "color-white",
  dim: "color-dim"
};

const CORRUPT_CHARS = "█▓▒░#@$%&ЖЖЖѪѬѮ";

const sleep = ms =>
  new Promise(resolve => setTimeout(resolve, ms));

function createMarkedText(text, options = {}) {
  const fragment = document.createDocumentFragment();

  const input = String(text ?? "");

  const pattern =
  /-wait:(\d+)-|-(glitch|corrupt|redact|hide|flip|shake|blink|big)-([\s\S]*?)-\2-|=(red|pink|yellow|white|dim)=([\s\S]*?)=\4=|\*([^*]+)\*|_([^_]+)_|~([^~]+)~|-(slow|fast)-([\s\S]*?)-\9-/g;

  const tokens = [];
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({
        type: "text",
        value: input.slice(lastIndex, match.index)
      });
    }

    if (match[1] !== undefined) {
      tokens.push({
        type: "wait",
        value: Number(match[1])
      });
    } else if (match[9] !== undefined) {
      tokens.push({
        type: "speed",
        name: match[9],
        value: match[10]
      });
    } else if (match[2] !== undefined) {
      tokens.push({
        type: "effect",
        name: match[2],
        value: match[3]
      });
    } else if (match[4] !== undefined) {
      tokens.push({
        type: "color",
        name: match[4],
        value: match[5]
      });
    } else if (match[6] !== undefined) {
      tokens.push({ type: "bold", value: match[6] });
    } else if (match[7] !== undefined) {
      tokens.push({ type: "italic", value: match[7] });
    } else {
      tokens.push({ type: "strike", value: match[8] });
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({
      type: "text",
      value: input.slice(lastIndex)
    });
  }

  return { fragment, tokens };
}

async function renderMarkedText(container, text, options = {}) {
  const { tokens } = createMarkedText(text);
  const animate = options.animate !== false;
  const defaultDelay = options.delay ?? 0;

  for (const token of tokens) {
    if (token.type === "wait") {
      if (animate) await sleep(Math.min(token.value, 30000));
      continue;
    }
    if (token.type === "speed") {
      if (token.name === "fast") {
        container.appendChild(document.createTextNode(token.value));
      } else {
        for (const char of token.value) {
          container.appendChild(document.createTextNode(char));

          if (animate) await sleep(90);
        }
      }
      continue;
    }
    if (token.type === "text") {
      container.appendChild(document.createTextNode(token.value));
      if (animate && defaultDelay > 0) {
        await sleep(defaultDelay);
      }
      continue;
    }

    const element = document.createElement("span");
    let value = token.value;

    if (token.type === "effect") {
      element.classList.add(TEXT_EFFECTS[token.name]);

      if (token.name === "corrupt") {
        element.dataset.original = value;
        element.textContent = value;
        container.appendChild(element);

        if (animate) startCorruption(element);
        continue;
      }

      if (token.name === "redact" || token.name === "hide") {
        element.classList.add("fx-redact-hover");
      }
    }

    if (token.type === "color") {
      element.classList.add(TEXT_COLORS[token.name]);
    }

    if (token.type === "bold") {
      element.classList.add("fx-bold");
    }

    if (token.type === "italic") {
      element.classList.add("fx-italic");
    }

    if (token.type === "strike") {
      element.classList.add("fx-strike");
    }

    element.textContent = value;
    container.appendChild(element);
  }
}

// =========================================================
// LIVE CORRUPTION
// =========================================================

function startCorruption(element) {
  const original = element.dataset.original || "";
  let counter = 0;

  const corrupt = () => {
    if (!element.isConnected) return;

    counter++;

    element.textContent = [...original].map(char => {
      if (char === " ") return " ";

      return Math.random() < 0.65
        ? CORRUPT_CHARS[
            Math.floor(Math.random() * CORRUPT_CHARS.length)
          ]
        : char;
    }).join("");

    if (counter < 100000) {
      element._corruptTimer = setTimeout(corrupt, 100 + Math.random() * 180);
    }
  };

  corrupt();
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
        "TIME              / inspect archive clock (admin can change it)",
        "FINALE            / open private channel (after decrypt)",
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