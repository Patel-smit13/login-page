/* ============================================
   AuthFlow — Authentication Logic
   auth.js
   ============================================ */

'use strict';

/* ===== TOAST SYSTEM ===== */
const Toast = {
  icons: {
    success: '✅',
    error:   '❌',
    info:    'ℹ️',
    warning: '⚠️'
  },
  titles: {
    success: 'Success',
    error:   'Error',
    info:    'Info',
    warning: 'Warning'
  },

  show(type, title, message, duration = 4000) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${this.icons[type]}</span>
      <div class="toast-body">
        <div class="toast-title">${title || this.titles[type]}</div>
        <div class="toast-msg">${message}</div>
      </div>
      <button class="toast-close" onclick="Toast.dismiss(this.parentElement)">✕</button>
      <div class="toast-bar"></div>
    `;
    container.appendChild(toast);

    // Auto-dismiss
    setTimeout(() => this.dismiss(toast), duration);
    return toast;
  },

  dismiss(toast) {
    if (!toast || toast.classList.contains('hide')) return;
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 400);
  },

  success(msg, title)  { return this.show('success', title, msg); },
  error(msg, title)    { return this.show('error',   title, msg); },
  info(msg, title)     { return this.show('info',    title, msg); },
  warning(msg, title)  { return this.show('warning', title, msg); }
};

/* ===== FAKE USER DATABASE (localStorage) ===== */
const DB = {
  getUsers() {
    try { return JSON.parse(localStorage.getItem('authflow_users') || '[]'); }
    catch { return []; }
  },
  saveUsers(users) {
    localStorage.setItem('authflow_users', JSON.stringify(users));
  },
  addUser(user) {
    const users = this.getUsers();
    users.push(user);
    this.saveUsers(users);
  },
  findUser(email) {
    return this.getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
  },
  getSession() {
    try { return JSON.parse(sessionStorage.getItem('authflow_session') || 'null'); }
    catch { return null; }
  },
  setSession(user) {
    sessionStorage.setItem('authflow_session', JSON.stringify(user));
  },
  clearSession() {
    sessionStorage.removeItem('authflow_session');
  }
};

/* ===== TAB SWITCHER ===== */
function switchTab(tab) {
  const loginForm    = document.getElementById('form-login');
  const registerForm = document.getElementById('form-register');
  const tabLogin     = document.getElementById('tab-login');
  const tabRegister  = document.getElementById('tab-register');
  const switcher     = document.querySelector('.tab-switcher');

  loginForm.classList.remove('active');
  registerForm.classList.remove('active');
  tabLogin.classList.remove('active');
  tabRegister.classList.remove('active');

  if (tab === 'login') {
    loginForm.classList.add('active');
    tabLogin.classList.add('active');
    switcher.removeAttribute('data-tab');
  } else {
    registerForm.classList.add('active');
    tabRegister.classList.add('active');
    switcher.setAttribute('data-tab', 'register');
  }
}

/* ===== PASSWORD VISIBILITY TOGGLE ===== */
function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  if (input.type === 'password') {
    input.type = 'text';
    btn.textContent = '🙈';
  } else {
    input.type = 'password';
    btn.textContent = '👁';
  }
}

/* ===== PASSWORD STRENGTH ===== */
function updateStrength(value) {
  const fill  = document.getElementById('strength-fill');
  const label = document.getElementById('strength-label');
  if (!fill) return;

  let score = 0;
  if (value.length >= 8)               score++;
  if (/[A-Z]/.test(value))             score++;
  if (/[0-9]/.test(value))             score++;
  if (/[^A-Za-z0-9]/.test(value))      score++;
  if (value.length >= 12)              score++;

  const levels = [
    { pct: '0%',   color: 'transparent', text: '' },
    { pct: '25%',  color: '#ff5e7e',     text: '🔴 Weak' },
    { pct: '50%',  color: '#fbbf24',     text: '🟡 Fair' },
    { pct: '75%',  color: '#38bdf8',     text: '🔵 Good' },
    { pct: '100%', color: '#22d3a0',     text: '🟢 Strong' },
  ];

  const level = levels[Math.min(score, 4)];
  fill.style.width      = level.pct;
  fill.style.background = level.color;
  label.textContent     = level.text;
}

/* ===== VALIDATE EMAIL ===== */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ===== SIMULATE ASYNC (fake network delay) ===== */
function fakeDelay(ms = 1200) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/* ===== SET BUTTON LOADING STATE ===== */
function setLoading(btn, loading) {
  if (loading) {
    btn.classList.add('loading');
    btn.disabled = true;
  } else {
    btn.classList.remove('loading');
    btn.disabled = false;
  }
}

/* ===== SHAKE ANIMATION for errors ===== */
function shakeCard(cardId) {
  const card = document.getElementById(cardId);
  card.style.animation = 'none';
  card.offsetHeight; // reflow
  card.style.animation = 'shake 0.4s cubic-bezier(.36,.07,.19,.97)';
  const style = document.createElement('style');
  style.textContent = `@keyframes shake {
    0%,100%{transform:translateX(0)}
    20%{transform:translateX(-8px)}
    40%{transform:translateX(8px)}
    60%{transform:translateX(-6px)}
    80%{transform:translateX(6px)}
  }`;
  document.head.appendChild(style);
  setTimeout(() => style.remove(), 500);
}

/* ===== HANDLE LOGIN ===== */
async function handleLogin() {
  const emailVal = document.getElementById('login-email').value.trim();
  const passVal  = document.getElementById('login-password').value;
  const btn      = document.querySelector('#form-login .btn-primary');

  // Validate
  if (!emailVal || !passVal) {
    Toast.warning('Please fill in all fields.', 'Missing Fields');
    shakeCard('form-login');
    return;
  }
  if (!isValidEmail(emailVal)) {
    Toast.error('Please enter a valid email address.', 'Invalid Email');
    shakeCard('form-login');
    return;
  }

  setLoading(btn, true);
  await fakeDelay(1300);
  setLoading(btn, false);

  const user = DB.findUser(emailVal);
  if (!user || user.password !== passVal) {
    Toast.error('Incorrect email or password. Please try again.', 'Login Failed');
    shakeCard('form-login');
    return;
  }

  // Persist session
  DB.setSession(user);
  Toast.success(`Welcome back, ${user.firstName}! 👋`, 'Successfully Logged In');

  setTimeout(() => showDashboard(user), 700);
}

/* ===== HANDLE REGISTER ===== */
async function handleRegister() {
  const firstName = document.getElementById('reg-firstname').value.trim();
  const lastName  = document.getElementById('reg-lastname').value.trim();
  const email     = document.getElementById('reg-email').value.trim();
  const password  = document.getElementById('reg-password').value;
  const confirm   = document.getElementById('reg-confirm').value;
  const terms     = document.getElementById('terms-check').checked;
  const btn       = document.querySelector('#form-register .btn-primary');

  // Validate
  if (!firstName || !lastName || !email || !password || !confirm) {
    Toast.warning('Please fill in all fields.', 'Missing Fields');
    shakeCard('form-register'); return;
  }
  if (!isValidEmail(email)) {
    Toast.error('Please enter a valid email address.', 'Invalid Email');
    shakeCard('form-register'); return;
  }
  if (password.length < 8) {
    Toast.warning('Password must be at least 8 characters.', 'Weak Password');
    shakeCard('form-register'); return;
  }
  if (password !== confirm) {
    Toast.error('Passwords do not match. Please check and try again.', 'Password Mismatch');
    shakeCard('form-register'); return;
  }
  if (!terms) {
    Toast.warning('You must agree to the Terms of Service to continue.', 'Terms Required');
    shakeCard('form-register'); return;
  }
  if (DB.findUser(email)) {
    Toast.error('An account with this email already exists.', 'Email Taken');
    shakeCard('form-register'); return;
  }

  setLoading(btn, true);
  await fakeDelay(1400);
  setLoading(btn, false);

  const user = {
    firstName, lastName,
    email,
    password,
    createdAt: new Date().toISOString()
  };
  DB.addUser(user);
  DB.setSession(user);

  Toast.success(`Account created for ${firstName}! You're all set. 🎉`, 'Successfully Registered');
  setTimeout(() => showDashboard(user), 700);
}

/* ===== SOCIAL LOGIN ===== */
async function handleSocial(provider) {
  Toast.info(`Connecting to ${provider}...`, 'Social Login');
  await fakeDelay(1000);
  // Demo: create a guest user
  const user = {
    firstName: provider,
    lastName: 'User',
    email: `${provider.toLowerCase()}@demo.com`,
    password: '',
    createdAt: new Date().toISOString()
  };
  DB.setSession(user);
  Toast.success(`Signed in with ${provider}!`, 'Login Successful');
  setTimeout(() => showDashboard(user), 700);
}

/* ===== FORGOT PASSWORD ===== */
function showForgot(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  if (!email || !isValidEmail(email)) {
    Toast.warning('Enter your email above first.', 'Email Required');
    return;
  }
  Toast.info(`Password reset link sent to ${email}`, 'Check Your Inbox 📬');
}

/* ===== SHOW DASHBOARD ===== */
function showDashboard(user) {
  document.getElementById('auth-section').style.display = 'none';
  const dash = document.getElementById('dashboard-section');
  dash.classList.remove('hidden');

  // Fill user info
  const initials = (user.firstName[0] + (user.lastName ? user.lastName[0] : '')).toUpperCase();
  document.getElementById('user-avatar').textContent       = initials;
  document.getElementById('user-display-name').textContent = `${user.firstName} ${user.lastName || ''}`;
  document.getElementById('dash-name').textContent         = user.firstName;

  // Member since
  const since = new Date(user.createdAt);
  document.getElementById('member-since').textContent = since.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

  // Activity log
  renderActivity(user);
}

/* ===== RENDER ACTIVITY ===== */
function renderActivity(user) {
  const list = document.getElementById('activity-list');
  const now  = new Date();
  const fmt  = (d) => d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  const events = [
    { dot: 'success', text: '🔐 Signed in successfully', time: fmt(now) },
    { dot: 'info',    text: '🛡️ Security check passed', time: fmt(new Date(now - 60000)) },
    { dot: 'info',    text: '📍 Session started from this device', time: fmt(new Date(now - 120000)) },
    { dot: 'warn',    text: '📧 Verify your email to unlock all features', time: fmt(new Date(now - 300000)) },
  ];

  list.innerHTML = events.map((ev, i) => `
    <div class="activity-item" style="animation-delay:${i * 0.1}s">
      <div class="activity-dot ${ev.dot}"></div>
      <span class="activity-text">${ev.text}</span>
      <span class="activity-time">${ev.time}</span>
    </div>
  `).join('');
}

/* ===== HANDLE LOGOUT ===== */
async function handleLogout() {
  Toast.info('Signing you out...', 'Logging Out');
  await fakeDelay(700);

  DB.clearSession();

  // Slide out dashboard
  const dash = document.getElementById('dashboard-section');
  dash.style.opacity = '0';
  dash.style.transform = 'translateY(-20px)';
  dash.style.transition = 'opacity 0.4s ease, transform 0.4s ease';

  setTimeout(() => {
    dash.classList.add('hidden');
    dash.style.opacity = '';
    dash.style.transform = '';

    const auth = document.getElementById('auth-section');
    auth.style.display = '';
    auth.style.opacity = '0';
    auth.style.transition = 'opacity 0.4s ease';
    setTimeout(() => { auth.style.opacity = '1'; }, 50);

    // Reset forms
    document.getElementById('login-email').value    = '';
    document.getElementById('login-password').value = '';
    switchTab('login');

    Toast.success('You have been securely logged out. Goodbye! 👋', 'Logged Out');
  }, 450);
}

/* ===== AUTO-LOGIN FROM SESSION ===== */
(function checkSession() {
  const session = DB.getSession();
  if (session) {
    document.getElementById('auth-section').style.display = 'none';
    showDashboard(session);
  }
})();

/* ===== KEYBOARD SHORTCUTS ===== */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const loginForm = document.getElementById('form-login');
    const regForm   = document.getElementById('form-register');
    if (loginForm.classList.contains('active')) handleLogin();
    if (regForm.classList.contains('active'))   handleRegister();
  }
});