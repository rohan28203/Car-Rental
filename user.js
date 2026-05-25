const USERS_KEY = 'automobile_users_v1';
const SESSION_KEY = 'automobile_session_v1';
const BOOKINGS_KEY = 'automobile_bookings_v1';

function $(id) {
  return document.getElementById(id);
}

const normalizePhone = (value) => String(value || '').replace(/[^\d+]/g, '').trim();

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

const getSession = () => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const setSession = (session) => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
};

const clearSession = () => {
  localStorage.removeItem(SESSION_KEY);
};

const getBookings = () => {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const setBookings = (bookings) => {
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
};

let currentUser = null;

const getCurrentUserPhoneNorm = () => normalizePhone(currentUser?.phone);

const getInitials = (name) => {
  const cleaned = String(name || '').trim();
  if (!cleaned) return 'U';
  const parts = cleaned.split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] || 'U';
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] || '') : '';
  return (first + last).toUpperCase();
};

const DEFAULT_AVATAR_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="User">
  <rect width="64" height="64" rx="32" fill="#b8b8b8"/>
  <path d="M32 34c8 0 14-6 14-14S40 6 32 6 18 12 18 20s6 14 14 14zm0 6c-12 0-22 6-22 14v4h44v-4c0-8-10-14-22-14z" fill="#fff" opacity="0.92"/>
</svg>`;

const getDefaultAvatarUrl = () => `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(DEFAULT_AVATAR_SVG)}`;

const fileToDataUrl = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(String(reader.result || ''));
  reader.onerror = reject;
  reader.readAsDataURL(file);
});

const resizeImageDataUrl = (dataUrl, { maxSize = 256, quality = 0.85 } = {}) => new Promise((resolve) => {
  const img = new Image();
  img.onload = () => {
    const w = img.naturalWidth || img.width || 0;
    const h = img.naturalHeight || img.height || 0;
    if (!w || !h) return resolve(dataUrl);

    const scale = Math.min(1, maxSize / Math.max(w, h));
    const outW = Math.max(1, Math.round(w * scale));
    const outH = Math.max(1, Math.round(h * scale));

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return resolve(dataUrl);
    ctx.drawImage(img, 0, 0, outW, outH);

    try {
      resolve(canvas.toDataURL('image/jpeg', quality));
    } catch {
      resolve(dataUrl);
    }
  };
  img.onerror = () => resolve(dataUrl);
  img.src = dataUrl;
});

const findCurrentUser = () => {
  const session = getSession();
  if (!session) return null;

  const users = getUsers();
  const id = String(session.userId || '').toLowerCase().trim();
  const phoneId = normalizePhone(session.phone || session.userId);

  return users.find(u =>
    String(u.email || '').toLowerCase() === id ||
    String(u.phone || '') === phoneId
  ) || null;
};

const formatDate = (iso) => {
  try {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleString();
  } catch {
    return '';
  }
};

const setTextIfExists = (id, value) => {
  const el = $(id);
  if (!el) return;
  el.textContent = value;
};

const renderBookingItem = (booking, options = {}) => {
  const div = document.createElement('div');
  div.className = 'booking-item';

  const top = document.createElement('div');
  top.className = 'booking-item__top';

  const id = document.createElement('div');
  id.className = 'booking-item__id';
  id.textContent = booking.bookingId || 'Booking';

  const date = document.createElement('div');
  date.className = 'booking-item__date';
  date.textContent = formatDate(booking.bookedOnISO || booking.bookedOn || '');

  top.appendChild(id);
  top.appendChild(date);

  const meta = document.createElement('div');
  meta.className = 'booking-item__meta';
  const car = booking.rental?.selected_car || booking.rental?.car_type || '';
  const pickup = booking.rental?.pickup_location || '';
  const when = booking.rental?.pickup_date ? `${booking.rental.pickup_date} ${booking.rental.pickup_time || ''}`.trim() : '';
  meta.textContent = [car, pickup, when].filter(Boolean).join(' \u2022 ') || 'Booking details';

  div.appendChild(top);
  div.appendChild(meta);

  if (options.removable && booking?.bookingId) {
    const actions = document.createElement('div');
    actions.className = 'booking-item__actions';

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'btn-secondary btn-secondary--sm danger';
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', () => {
      const phone = getCurrentUserPhoneNorm();
      if (!phone) return;
      const ok = window.confirm(`Remove booking ${booking.bookingId}?`);
      if (!ok) return;

      const bookings = getBookings();
      const next = bookings.filter(b => !(
        String(b.bookingId || '') === String(booking.bookingId) &&
        normalizePhone(b.customerPhone) === phone
      ));
      setBookings(next);
      renderBookings(currentUser);
    });

    actions.appendChild(removeBtn);
    div.appendChild(actions);
  }

  return div;
};

const renderBookings = (user) => {
  const all = getBookings();
  const phone = normalizePhone(user?.phone);
  const filtered = all
    .filter(b => normalizePhone(b.customerPhone) === phone)
    .sort((a, b) => String(b.bookedOnISO || '').localeCompare(String(a.bookedOnISO || '')));

  const list = $('bookingList');
  const listFull = $('bookingListFull');

  const emptyEl = document.createElement('div');
  emptyEl.className = 'muted';
  emptyEl.textContent = 'No bookings yet. Click \"Book\" to create one.';

  if (list) {
    list.replaceChildren();
    const slice = filtered.slice(0, 3);
    if (slice.length === 0) list.appendChild(emptyEl.cloneNode(true));
    slice.forEach(b => list.appendChild(renderBookingItem(b)));
  }

  if (listFull) {
    listFull.replaceChildren();
    if (filtered.length === 0) listFull.appendChild(emptyEl);
    filtered.forEach(b => listFull.appendChild(renderBookingItem(b, { removable: true })));
  }

  // Dashboard quick stats (safe if elements are missing)
  setTextIfExists('statBookingsTotal', String(filtered.length));
  const latest = filtered[0];
  const latestDate = latest ? (formatDate(latest.bookedOnISO || latest.bookedOn || '') || '—') : '—';
  setTextIfExists('statLastBooking', latestDate);
};

// Navbar menu toggle (mobile)
const menuBtn = $('menu_btn');
const navLinks = $('nav-links');
const menuBtnIcon = menuBtn ? menuBtn.querySelector('i') : null;
const toggleMenu = () => {
  if (!navLinks || !menuBtnIcon) return;
  navLinks.classList.toggle('open');
  const isOpen = navLinks.classList.contains('open');
  menuBtnIcon.setAttribute('class', isOpen ? 'ri-close-line' : 'ri-menu-line');
};
if (menuBtn) {
  menuBtn.addEventListener('click', toggleMenu);
  menuBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') toggleMenu();
  });
}
if (navLinks) {
  navLinks.addEventListener('click', () => {
    navLinks.classList.remove('open');
    if (menuBtnIcon) menuBtnIcon.setAttribute('class', 'ri-menu-line');
  });
}

// Settings panel
const profileNavBtn = $('profileNavBtn');
const profileNavBtnMobile = $('profileNavBtnMobile');
const settingsBtn = $('settingsBtn');
const settingsPanel = $('settingsPanel');
const settingsBackdrop = $('settingsBackdrop');
const closeSettings = $('closeSettings');
const logoutBtn = $('logoutBtn');

const clearSettingsSelection = () => {
  const tabs = Array.from(document.querySelectorAll('.settings__tab'));
  const panels = Array.from(document.querySelectorAll('.settings__panel'));
  tabs.forEach(t => {
    t.classList.remove('active');
    t.setAttribute('aria-selected', 'false');
  });
  panels.forEach(p => p.classList.remove('active'));
  settingsPanel?.classList.add('is-empty');
};

const openSettings = (tab = null) => {
  if (!settingsPanel || !settingsBackdrop) return;
  settingsPanel.classList.add('is-open');
  settingsBackdrop.classList.add('is-open');
  settingsPanel.setAttribute('aria-hidden', 'false');
  settingsBackdrop.setAttribute('aria-hidden', 'false');
  if (tab) selectSettingsTab(tab);
  else clearSettingsSelection();
};

const closeSettingsPanel = () => {
  if (!settingsPanel || !settingsBackdrop) return;
  settingsPanel.classList.remove('is-open');
  settingsBackdrop.classList.remove('is-open');
  settingsPanel.setAttribute('aria-hidden', 'true');
  settingsBackdrop.setAttribute('aria-hidden', 'true');
};

const selectSettingsTab = (tab) => {
  if (!tab) return;
  settingsPanel?.classList.remove('is-empty');
  const tabs = Array.from(document.querySelectorAll('.settings__tab'));
  const panels = Array.from(document.querySelectorAll('.settings__panel'));
  tabs.forEach(t => {
    const isActive = t.getAttribute('data-tab') === tab;
    t.classList.toggle('active', isActive);
    t.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });
  panels.forEach(p => p.classList.toggle('active', p.getAttribute('data-panel') === tab));
};

// Profile edit mode
const profileEditBtn = $('profileEditBtn');
const profileSaveBtn = $('profileSaveBtn');
const profileName = $('pName');
const profileEmail = $('pEmail');
const profilePhotoInput = $('profilePhotoInput');
const profilePhotoChange = $('profilePhotoChange');
const profilePhotoRemove = $('profilePhotoRemove');
const profilePhotoPreview = $('profilePhotoPreview');

const setProfileEditing = (isEditing) => {
  if (!profileName || !profileEmail) return;
  profileName.readOnly = !isEditing;
  profileEmail.readOnly = !isEditing;
  profileName.setAttribute('aria-readonly', (!isEditing).toString());
  profileEmail.setAttribute('aria-readonly', (!isEditing).toString());
  if (profileSaveBtn) profileSaveBtn.disabled = !isEditing;
  if (profileEditBtn) profileEditBtn.innerHTML = isEditing
    ? '<i class="ri-close-line" aria-hidden="true"></i> Cancel'
    : '<i class="ri-edit-2-line" aria-hidden="true"></i> Edit';

  if (!isEditing && currentUser) renderUser(currentUser);
  if (isEditing) profileName.focus();
};

settingsBtn?.addEventListener('click', () => {
  openSettings(null);
  setProfileEditing(false);
});
profileNavBtn?.addEventListener('click', () => {
  openSettings('profile');
  setProfileEditing(false);
});
profileNavBtnMobile?.addEventListener('click', () => {
  openSettings('profile');
  setProfileEditing(false);
});
closeSettings?.addEventListener('click', closeSettingsPanel);
settingsBackdrop?.addEventListener('click', closeSettingsPanel);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeSettingsPanel();
});

document.querySelectorAll('.settings__tab').forEach(tab => {
  tab.addEventListener('click', () => selectSettingsTab(tab.getAttribute('data-tab')));
});

// Quick buttons
$('openProfileEdit')?.addEventListener('click', () => {
  openSettings('profile');
  setProfileEditing(true);
});
$('openPassword')?.addEventListener('click', () => {
  openSettings('password');
  $('oldPass')?.focus();
});
$('openBookings')?.addEventListener('click', () => openSettings('bookings'));
profileEditBtn?.addEventListener('click', () => setProfileEditing(profileName?.readOnly));

profilePhotoChange?.addEventListener('click', () => {
  $('photoStatus')?.replaceChildren();
  try {
    profilePhotoInput?.showPicker?.();
  } catch {
    profilePhotoInput?.click();
  }
});

profilePhotoInput?.addEventListener('change', async () => {
  const status = $('photoStatus');
  if (status) status.textContent = '';

  const file = profilePhotoInput.files?.[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    if (status) status.textContent = 'Please select an image file.';
    return;
  }

  try {
    const dataUrl = await fileToDataUrl(file);
    const resized = await resizeImageDataUrl(dataUrl, { maxSize: 256, quality: 0.85 });
    const updated = updateUser({ avatarUrl: resized });
    if (updated) {
      currentUser = updated;
      renderUser(updated);
      if (status) status.textContent = 'Photo updated.';
    }
  } catch {
    if (status) status.textContent = 'Could not update photo.';
  } finally {
    if (profilePhotoInput) profilePhotoInput.value = '';
  }
});

profilePhotoRemove?.addEventListener('click', () => {
  const status = $('photoStatus');
  if (status) status.textContent = '';
  const ok = window.confirm('Remove profile photo?');
  if (!ok) return;
  const updated = updateUser({ avatarUrl: '' });
  if (updated) {
    currentUser = updated;
    renderUser(updated);
    if (status) status.textContent = 'Photo removed.';
  }
});

$('clearBookings')?.addEventListener('click', () => {
  const phone = getCurrentUserPhoneNorm();
  if (!phone) return;
  const ok = window.confirm('Clear your booking history?');
  if (!ok) return;

  const bookings = getBookings();
  const next = bookings.filter(b => normalizePhone(b.customerPhone) !== phone);
  setBookings(next);
  renderBookings(currentUser);
});

// Forms
const profileForm = $('profileForm');
const passwordForm = $('passwordForm');

const renderUser = (user) => {
  $('userName').textContent = user?.name || 'User';
  $('kvName').textContent = user?.name || '-';
  $('kvEmail').textContent = user?.email || '-';
  $('kvPhone').textContent = user?.phone || '-';

  const dashName = $('dashProfileName');
  if (dashName) dashName.textContent = user?.name || 'User';
  const dashEmail = $('dashProfileEmail');
  if (dashEmail) dashEmail.textContent = user?.email || '-';

  $('pName').value = user?.name || '';
  $('pEmail').value = user?.email || '';
  $('pPhone').value = user?.phone || '';

  const navName = $('navProfileName');
  if (navName) navName.textContent = user?.name || 'User';

  const navAvatar = $('navProfileAvatar');
  const navAvatarText = $('navProfileAvatarText');
  if (navAvatarText) navAvatarText.textContent = getInitials(user?.name);

  const navImg = $('navProfileImg');
  const avatarUrl = user?.avatarUrl || user?.photoUrl || user?.photo || '';
  if (navImg) navImg.src = avatarUrl ? String(avatarUrl) : getDefaultAvatarUrl();
  if (navAvatar) navAvatar.classList.toggle('has-photo', Boolean(avatarUrl));

  if (profilePhotoPreview) profilePhotoPreview.src = avatarUrl ? String(avatarUrl) : getDefaultAvatarUrl();

  const dashAvatar = $('dashProfileAvatar');
  const dashAvatarText = $('dashProfileAvatarText');
  if (dashAvatarText) dashAvatarText.textContent = getInitials(user?.name);
  const dashImg = $('dashProfileImg');
  if (dashImg) dashImg.src = avatarUrl ? String(avatarUrl) : getDefaultAvatarUrl();
  if (dashAvatar) dashAvatar.classList.toggle('has-photo', Boolean(avatarUrl));

  const profileComplete = Boolean(String(user?.name || '').trim())
    && Boolean(String(user?.email || '').trim())
    && Boolean(String(user?.phone || '').trim());
  setTextIfExists('statProfileStatus', profileComplete ? 'Complete' : 'Needs update');
};

const updateUser = (patch) => {
  const session = getSession();
  const users = getUsers();
  const current = findCurrentUser();
  if (!session || !current) return null;

  const idx = users.findIndex(u => String(u.phone || '') === String(current.phone || ''));
  if (idx < 0) return null;

  const updated = { ...users[idx], ...patch };
  users[idx] = updated;
  setUsers(users);
  setSession({ ...session, userId: String(updated.email || '').toLowerCase(), phone: updated.phone });
  return updated;
};

profileForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const status = $('profileStatus');
  if (status) status.textContent = '';

  if (profileSaveBtn?.disabled) return;

  const name = $('pName').value.trim();
  const email = $('pEmail').value.trim();
  if (!name || !email) return;

  const users = getUsers();
  const current = findCurrentUser();
  const emailNorm = email.toLowerCase();
  const duplicate = users.find(u => String(u.email || '').toLowerCase() === emailNorm && String(u.phone || '') !== String(current?.phone || ''));
  if (duplicate) {
    if (status) status.textContent = 'Email already used by another account.';
    return;
  }

  const updated = updateUser({ name, email });
  if (updated) {
    currentUser = updated;
    renderUser(updated);
    renderBookings(updated);
    if (status) status.textContent = 'Saved.';
    setProfileEditing(false);
  }
});

passwordForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const status = $('passwordStatus');
  if (status) status.textContent = '';

  const oldPass = $('oldPass').value;
  const newPass = $('newPass').value;
  const newPass2 = $('newPass2').value;
  const current = findCurrentUser();
  if (!current) return;

  if (!oldPass || !newPass || !newPass2) return;
  if (current.password !== oldPass) {
    if (status) status.textContent = 'Old password is incorrect.';
    return;
  }
  if (newPass !== newPass2) {
    if (status) status.textContent = 'New passwords do not match.';
    return;
  }

  const updated = updateUser({ password: newPass });
  if (updated) {
    $('oldPass').value = '';
    $('newPass').value = '';
    $('newPass2').value = '';
    if (status) status.textContent = 'Password updated.';
  }
});

logoutBtn?.addEventListener('click', () => {
  clearSession();
  window.location.href = 'index.html';
});

// Boot
const boot = () => {
  const user = findCurrentUser();
  if (!user) {
    window.location.href = 'register.html';
    return;
  }
  currentUser = user;
  renderUser(user);
  renderBookings(user);
  setProfileEditing(false);

  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('openSettings') === '1') {
      const tab = params.get('tab');
      openSettings(tab || null);
    }
  } catch {}
};

boot();
