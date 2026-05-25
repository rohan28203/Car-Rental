function $(id) {
  return document.getElementById(id);
}

function clearInvalid() {
  const inputs = Array.from(document.querySelectorAll('.form-group input'));
  for (const input of inputs) input.classList.remove('is-invalid');
}

function markInvalid(input) {
  if (!input) return;
  input.classList.add('is-invalid');
  input.focus();
}

function closeModal() {
  // register.html is a standalone page; hiding the overlay makes the screen look blank.
  // So "close" should navigate back to the site instead of hiding the only UI.
  if (window.history.length > 1) {
    window.history.back();
    return;
  }
  window.location.href = 'index.html';
}

function closeModalOutside(event) {
  if (event && event.target && event.target.id === 'modalOverlay') closeModal();
}

function switchTab(tab) {
  const loginTabButton = document.querySelector('.modal-tab[onclick*="login"]');
  const registerTabButton = document.querySelector('.modal-tab[onclick*="register"]');

  const loginPanel = $('tab-login');
  const registerPanel = $('tab-register');

  const showLogin = tab === 'login';

  if (loginTabButton) loginTabButton.classList.toggle('active', showLogin);
  if (registerTabButton) registerTabButton.classList.toggle('active', !showLogin);

  if (loginPanel) loginPanel.classList.toggle('active', showLogin);
  if (registerPanel) registerPanel.classList.toggle('active', !showLogin);

  clearInvalid();
}

const USERS_KEY = 'automobile_users_v1';
const SESSION_KEY = 'automobile_session_v1';

const getUsers = () => {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const setUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

const setSession = (session) => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
};

const normalizePhone = (value) => String(value || '').replace(/[^\d+]/g, '').trim();

let otpState = null; // { phone, code, expiresAt, cooldownUntil }
let resendTimer = null;

function setOtpUi({ showOtp, status, help, canResend, registerLabel, enableRegister } = {}) {
  const otpGroup = $('otpGroup');
  const otpStatus = $('otpStatus');
  const otpHelp = $('otpHelp');
  const resendBtn = $('resendOtpBtn');
  const registerBtn = $('registerBtn');

  if (otpGroup) otpGroup.classList.toggle('hidden', !showOtp);
  if (otpStatus && typeof status === 'string') otpStatus.textContent = status;
  if (otpHelp && typeof help === 'string') otpHelp.textContent = help;
  if (resendBtn && typeof canResend === 'boolean') resendBtn.disabled = !canResend;
  if (registerBtn && typeof registerLabel === 'string') registerBtn.textContent = registerLabel;
  if (registerBtn && typeof enableRegister === 'boolean') registerBtn.disabled = !enableRegister;
}

function startResendCooldown(ms) {
  const resendBtn = $('resendOtpBtn');
  const otpHelp = $('otpHelp');
  if (!resendBtn || !otpHelp) return;

  if (resendTimer) window.clearInterval(resendTimer);
  const end = Date.now() + ms;
  resendBtn.disabled = true;

  resendTimer = window.setInterval(() => {
    const left = end - Date.now();
    if (left <= 0) {
      window.clearInterval(resendTimer);
      resendTimer = null;
      resendBtn.disabled = false;
      otpHelp.textContent = 'Didn’t get the code?';
      return;
    }
    otpHelp.textContent = `Resend available in ${Math.ceil(left / 1000)}s`;
  }, 250);
}

function sendOtp(isResend = false) {
  clearInvalid();

  const phone = $('rPhone');
  if (!phone || !phone.value.trim()) return markInvalid(phone);

  const phoneNorm = normalizePhone(phone.value);
  if (!phoneNorm || phoneNorm.replace(/\D/g, '').length < 10) {
    markInvalid(phone);
    alert('Please enter a valid phone number.');
    return;
  }

  const code = String(Math.floor(100000 + Math.random() * 900000));
  otpState = {
    phone: phoneNorm,
    code,
    expiresAt: Date.now() + 5 * 60 * 1000,
    cooldownUntil: Date.now() + 30 * 1000,
  };

  const otpInput = $('rOtp');
  if (otpInput) otpInput.value = '';

  setOtpUi({
    showOtp: true,
    status: isResend
      ? `OTP resent to ${phoneNorm}. (Demo OTP: ${code})`
      : `OTP sent to ${phoneNorm}. (Demo OTP: ${code})`,
    help: 'Enter the 6 digit code to verify your phone.',
    canResend: false,
    registerLabel: 'Verify OTP & Register',
    enableRegister: true,
  });

  startResendCooldown(30 * 1000);
}

function resetOtpState() {
  otpState = null;
  const otpInput = $('rOtp');
  if (otpInput) otpInput.value = '';
  if (resendTimer) {
    window.clearInterval(resendTimer);
    resendTimer = null;
  }
  setOtpUi({
    showOtp: false,
    status: '',
    help: 'We’ll send a code to your phone.',
    canResend: false,
    registerLabel: 'Create Account',
    enableRegister: true,
  });
}

function handleLogin() {
  clearInvalid();

  const email = $('lEmail');
  const password = $('lPassword');

  if (!email || !email.value.trim()) return markInvalid(email);
  if (!password || !password.value.trim()) return markInvalid(password);

  const identifier = email.value.trim().toLowerCase();
  const pass = password.value;
  const users = getUsers();
  const found = users.find(u => (String(u.email || '').toLowerCase() === identifier || String(u.phone || '') === normalizePhone(identifier)) && u.password === pass);

  if (!found) {
    markInvalid(password);
    alert('Invalid login details.');
    return;
  }

  setSession({ userId: String(found.email || '').toLowerCase(), phone: found.phone, createdAt: new Date().toISOString() });
  window.location.href = 'user.html';
}

function handleRegister() {
  clearInvalid();

  const name = $('rName');
  const email = $('rEmail');
  const phone = $('rPhone');
  const password = $('rPassword');
  const confirm = $('rConfirm');
  const otpInput = $('rOtp');

  if (!name || !name.value.trim()) return markInvalid(name);
  if (!email || !email.value.trim()) return markInvalid(email);
  if (!phone || !phone.value.trim()) return markInvalid(phone);
  if (!password || !password.value.trim()) return markInvalid(password);
  if (!confirm || !confirm.value.trim()) return markInvalid(confirm);
  if (password.value !== confirm.value) {
    markInvalid(confirm);
    alert('Passwords do not match.');
    return;
  }

  const phoneNorm = normalizePhone(phone.value);
  const users = getUsers();
  const emailNorm = email.value.trim().toLowerCase();
  const duplicate = users.find(u => String(u.email || '').toLowerCase() === emailNorm || String(u.phone || '') === phoneNorm);
  if (duplicate) {
    alert('Account already exists for this email/phone. Please login.');
    switchTab('login');
    const lEmail = $('lEmail');
    if (lEmail) lEmail.value = phoneNorm || email.value.trim();
    return;
  }

  if (!otpState || otpState.phone !== phoneNorm) {
    sendOtp(false);
    return;
  }

  if (Date.now() > otpState.expiresAt) {
    alert('OTP expired. Please request a new OTP.');
    sendOtp(true);
    return;
  }

  if (!otpInput || !otpInput.value.trim()) {
    markInvalid(otpInput);
    return;
  }

  const entered = otpInput.value.trim().replace(/\s+/g, '');
  if (entered !== otpState.code) {
    markInvalid(otpInput);
    alert('Incorrect OTP. Please try again.');
    return;
  }

  const newUser = {
    name: name.value.trim(),
    email: email.value.trim(),
    phone: phoneNorm,
    password: password.value,
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  setUsers(users);

  setOtpUi({
    showOtp: true,
    status: 'Phone verified. Account created successfully.',
    help: 'Verified.',
    canResend: false,
    registerLabel: 'Account Created',
    enableRegister: false,
  });

  alert('Verified! Please login.');
  switchTab('login');
  const lEmail = $('lEmail');
  if (lEmail) lEmail.value = phoneNorm || email.value.trim();
  const lPassword = $('lPassword');
  if (lPassword) lPassword.value = '';
  resetOtpState();
}

function socialLogin(provider) {
  if (provider === 'Google') {
    window.open('https://accounts.google.com/signin', '_blank', 'noopener,noreferrer');
    return;
  }

  if (provider === 'Facebook') {
    window.open('https://www.facebook.com/login/', '_blank', 'noopener,noreferrer');
    return;
  }

  alert(`Continue with ${provider}`);
}

document.addEventListener('DOMContentLoaded', () => {
  // Ensure correct default tab state if HTML classes get edited
  switchTab('login');

  const phone = $('rPhone');
  if (phone) {
    phone.addEventListener('input', () => {
      if (!otpState) return;
      const phoneNorm = normalizePhone(phone.value);
      if (otpState.phone !== phoneNorm) resetOtpState();
    });
  }
});
