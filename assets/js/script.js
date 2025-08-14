// =============================
// 1) Atur Tanggal & Lokasi Acara
// =============================
const EVENT_DATE = new Date('2025-08-25T08:00:00+07:00');
const LOCATION_TEXT = 'Taman Budaya Tegal';
document.getElementById('loc').textContent = LOCATION_TEXT;
document.getElementById('dateLabel').textContent = '25 juli s/d 25 agustus 2025';

// =============================
// 2) Countdown Timer
// =============================
const dEl = document.getElementById('d');
const hEl = document.getElementById('h');
const mEl = document.getElementById('m');
const sEl = document.getElementById('s');

function updateCountdown() {
  const now = new Date();
  const diff = EVENT_DATE - now;
  if (diff <= 0) {
    dEl.textContent = '00';
    hEl.textContent = '00';
    mEl.textContent = '00';
    sEl.textContent = '00';
    return;
  }
  const sec = Math.floor(diff / 1000);
  const days = Math.floor(sec / 86400);
  const hours = Math.floor((sec % 86400) / 3600);
  const mins = Math.floor((sec % 3600) / 60);
  const secs = sec % 60;
  dEl.textContent = String(days).padStart(2, '0');
  hEl.textContent = String(hours).padStart(2, '0');
  mEl.textContent = String(mins).padStart(2, '0');
  sEl.textContent = String(secs).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// =============================
// 3) Form Validation
// =============================
const form = document.getElementById('regForm');
const statusEl = document.getElementById('formStatus');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    statusEl.textContent = '';
    const data = Object.fromEntries(new FormData(form).entries());
    const waOK = /^0\\d{8,14}$/.test(data.wa || '');
    const mailOK = /.+@.+\\..+/.test(data.email || '');
    if (!data.nama) {
      statusEl.textContent = 'Nama wajib diisi.';
      statusEl.className = 'warn';
      return;
    }
    if (!waOK) {
      statusEl.textContent = 'Nomor WA tidak valid.';
      statusEl.className = 'warn';
      return;
    }
    if (!mailOK) {
      statusEl.textContent = 'Email tidak valid.';
      statusEl.className = 'warn';
      return;
    }
    if (!document.getElementById('consent').checked) {
      statusEl.textContent = 'Mohon setujui penggunaan data.';
      statusEl.className = 'warn';
      return;
    }
    statusEl.textContent = 'Pendaftaran berhasil (demo). Panitia akan menghubungi Anda.';
    statusEl.className = 'ok';
    form.reset();
  });
}

// =============================
// 4) Back to Top Button
// =============================
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    toTop.classList.add('show');
  } else {
    toTop.classList.remove('show');
  }
});
