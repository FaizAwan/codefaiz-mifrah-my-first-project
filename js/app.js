// ===== Admin Panel - localStorage based auth (demo) =====
// Data localStorage mein "adminAuth" key ke andar save hota hai.

const STORAGE_KEY = "adminAuth";
const SESSION_KEY = "adminSession";
const DEFAULT_USER = "admin";
const DEFAULT_PASS = "admin123";

// ---------- Helpers ----------
function loadAuth() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) return JSON.parse(raw);
  // Pehli baar: default admin banayein
  const initial = {
    username: DEFAULT_USER,
    password: DEFAULT_PASS,
    recoveryCode: generateCode(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  return initial;
}

function saveAuth(auth) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
}

function generateCode() {
  // Example: AB7K-29QX-M4PD
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 12; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
    if (i === 3 || i === 7) out += "-";
  }
  return out;
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function setMsg(id, text, type) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = "msg " + (type || "");
}

// ---------- Init ----------
const auth = loadAuth();

function renderRecoveryCode() {
  document.getElementById("recovery-code-display").textContent = loadAuth().recoveryCode;
}

function init() {
  if (sessionStorage.getItem(SESSION_KEY) === "1") {
    renderRecoveryCode();
    showScreen("dashboard-screen");
  } else {
    showScreen("login-screen");
  }
}

// ---------- Login ----------
document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const user = document.getElementById("login-username").value.trim();
  const pass = document.getElementById("login-password").value;
  const data = loadAuth();

  if (user === data.username && pass === data.password) {
    sessionStorage.setItem(SESSION_KEY, "1");
    setMsg("login-msg", "");
    document.getElementById("login-form").reset();
    renderRecoveryCode();
    showScreen("dashboard-screen");
  } else {
    setMsg("login-msg", "Username ya password galat hai.", "error");
  }
});

// ---------- Forgot / Reset ----------
document.getElementById("show-forgot").addEventListener("click", () => {
  setMsg("reset-msg", "");
  showScreen("forgot-screen");
});

document.getElementById("back-login").addEventListener("click", () => {
  showScreen("login-screen");
});

document.getElementById("reset-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const code = document.getElementById("reset-code").value.trim().toUpperCase();
  const newPass = document.getElementById("reset-new").value;
  const data = loadAuth();

  if (code !== data.recoveryCode) {
    setMsg("reset-msg", "Recovery code galat hai.", "error");
    return;
  }
  if (newPass.length < 6) {
    setMsg("reset-msg", "Password kam se kam 6 characters ka hona chahiye.", "error");
    return;
  }

  data.password = newPass;
  data.recoveryCode = generateCode(); // naya code, purana invalid
  saveAuth(data);

  document.getElementById("reset-form").reset();
  setMsg("reset-msg", "Password reset ho gaya! Ab login karein.", "success");
});

// ---------- Change Password ----------
document.getElementById("change-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const oldPass = document.getElementById("old-pass").value;
  const newPass = document.getElementById("new-pass").value;
  const data = loadAuth();

  if (oldPass !== data.password) {
    setMsg("change-msg", "Purana password galat hai.", "error");
    return;
  }
  if (newPass.length < 6) {
    setMsg("change-msg", "Naya password kam se kam 6 characters ka hona chahiye.", "error");
    return;
  }

  data.password = newPass;
  saveAuth(data);
  document.getElementById("change-form").reset();
  setMsg("change-msg", "Password update ho gaya.", "success");
});

// ---------- Recovery Code Regenerate ----------
document.getElementById("regen-code").addEventListener("click", () => {
  const data = loadAuth();
  data.recoveryCode = generateCode();
  saveAuth(data);
  renderRecoveryCode();
});

// ---------- Logout ----------
document.getElementById("logout-btn").addEventListener("click", () => {
  sessionStorage.removeItem(SESSION_KEY);
  showScreen("login-screen");
});

init();