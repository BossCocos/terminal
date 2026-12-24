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
  playerEmail: "player@example.com",
  adminEmail: "booscocos2@gmail.com",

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
// Admin can post as different forum identities using the "POST AS" selector.
const FORUM_PERSONAS = {
  player: ["Visitor", "ArchiveUser"],
  admin: ["ArchiveUser", "M.", "Operator", "Witness", "Unknown"]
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
let currentNickname = "Visitor";
let chatChannel = null;
let finaleUnlocked = false;

function show(id) { $(id).classList.remove("hidden"); }
function hide(id) { $(id).classList.add("hidden"); }

function printLine(text = "", type = "") {
  const node = document.createElement("div");
  node.className = "output-line " + type;
  node.textContent = text;
  $("output").appendChild(node);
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
    player: "player@example.com",
    admin: "booscocos2@gmail.com"
};

async function login(accessKey) {
    // First try PLAYER
    let { data, error } = await supabase.auth.signInWithPassword({
        email: ACCOUNTS.player,
        password: accessKey
    });

    if (!error) {
        currentRole = "PLAYER";
        return true;
    }

    // If player login fails, try ADMIN
    const adminLogin = await supabase.auth.signInWithPassword({
        email: ACCOUNTS.admin,
        password: accessKey
    });

    if (!adminLogin.error) {
        currentRole = "ADMIN";
        return true;
    }
    return false;
}

  $("login-button").disabled = true;
  errorBox.textContent = "VERIFYING IDENTITY ....";

  try {
    // Try PLAYER first.
    let result = await db.auth.signInWithPassword({
      email: ACCOUNTS.player,
      password: accessKey
    });

    let role = "player";

    // If PLAYER login fails, try ADMIN.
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
    currentNickname = role === "admin" ? "Operator" : "Visitor";

    $("access-key").value = "";
    errorBox.textContent = "";
    showTerminal();
  } catch (error) {
    console.error("Authentication error:", error);
    errorBox.textContent = "CONNECTION ERROR. TRY AGAIN.";
  } finally {
    button.disabled = false;
  }


$("login-button").addEventListener("click", login);

$("access-key").addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    login();
  }
});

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

function logout() {
  if (db) {
    db.auth.signOut();
    if (chatChannel) {
      db.removeChannel(chatChannel);
      chatChannel = null;
    }
  }
  currentUser = null;
  currentRole = null;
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
  const select = $("forum-persona");
  select.replaceChildren();
  (FORUM_PERSONAS[currentRole] || FORUM_PERSONAS.player).forEach(name => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    select.appendChild(option);
  });
  if (currentRole === "admin") {
    $("forum-nickname").value = "Operator";
  } else {
    $("forum-nickname").value = currentNickname;
  }
}

function renderPost(post) {
  const root = document.createElement("article");
  root.className = "post";
  const head = document.createElement("div");
  head.className = "post-head";
  const date = post.created_at ? new Date(post.created_at).toLocaleString() : "JUST NOW";
  head.textContent = ".... " + post.nickname + " / " + date;
  const body = document.createElement("div");
  body.className = "post-body";
  body.textContent = post.content;
  root.append(head, body);
  $("forum-messages").appendChild(root);
  $("forum-messages").scrollTop = $("forum-messages").scrollHeight;
}

async function openForum() {
  if (!db || !currentUser) return printLine("CHAT SERVICE NOT CONFIGURED.", "error");
  setScreen("forum-screen");
  setPersonaOptions();
  $("forum-messages").replaceChildren();

  const { data, error } = await db
    .from("messages")
    .select("id,nickname,content,created_at")
    .order("created_at", { ascending: true })
    .limit(150);

  if (error) {
    renderPost({ nickname: "SYSTEM", content: "Could not load messages. Check Supabase table and policies." });
  } else {
    data.forEach(renderPost);
  }

  if (!chatChannel) {
    chatChannel = db.channel("archive-forum")
      .on("postgres_changes", {
        event: "INSERT",
        schema: "public",
        table: "messages"
      }, payload => renderPost(payload.new))
      .subscribe();
  }
}

$("forum-close").addEventListener("click", () => {
  setScreen("terminal-screen");
  $("command-input").focus();
});

async function sendForumPost() {
  const content = $("forum-input").value.trim();
  const nickname = $("forum-nickname").value.trim().slice(0, 24);
  const persona = $("forum-persona").value;
  if (!content || !nickname) return;

  const { error } = await db.from("messages").insert({
    user_id: currentUser.id,
    nickname: currentRole === "admin" ? persona + " (" + nickname + ")" : nickname,
    content
  });

  if (error) {
    alert("Message could not be sent. Check the Supabase setup.");
    return;
  }
  $("forum-input").value = "";
}

$("forum-send").addEventListener("click", sendForumPost);
$("forum-input").addEventListener("keydown", e => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendForumPost();
  }
});

function openFinale() {
  setScreen("finale-screen");
  $("finale-output").replaceChildren();
  FINALE_LINES.forEach((line, index) => {
    const node = document.createElement("div");
    node.className = "finale-line" + (index > 2 ? " distort" : "");
    node.textContent = line;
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
  reply.textContent = "ENTITY: I can hear you.";
  $("finale-output").appendChild(reply);
});

$("finale-back").addEventListener("click", () => {
  setScreen("terminal-screen");
  $("command-input").focus();
});