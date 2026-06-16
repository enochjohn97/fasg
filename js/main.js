// ── LANGUAGE SYSTEM ──
let currentLang = 'en';

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  // Update all translatable elements
  document.querySelectorAll('[data-fr][data-en]').forEach(el => {
    const val = el.getAttribute('data-' + lang);
    if (!val) return;
    // If it contains HTML tags (em, etc.) use innerHTML
    if (val.includes('<')) {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });
  // Toggle button states
  document.getElementById('btn-fr').classList.toggle('active', lang === 'fr');
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
}

// Init on load
document.addEventListener('DOMContentLoaded', () => setLang('en'));

// ── PAGE SWITCHER ──
function showPage(id, el) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  if (el) el.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (window.innerWidth < 900) toggleSidebar(false);
  // Re-observe reveals on new page
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.in)').forEach(el => observer.observe(el));
  }, 100);
}

// ── SIDEBAR ──
function toggleSidebar(forceState) {
  const s = document.getElementById('sidebar');
  const o = document.getElementById('overlay');
  const open = forceState !== undefined ? forceState : !s.classList.contains('open');
  s.classList.toggle('open', open);
  o.classList.toggle('open', open);
}

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── COUNTER ANIMATION ──
function animateCounters() {
  document.querySelectorAll('.stat__num[data-raw]').forEach(el => {
    const target = parseInt(el.getAttribute('data-raw'));
    const suffix = el.textContent.includes('+') ? '+' : '';
    let cur = 0;
    const step = target / 60;
    const iv = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = Math.round(cur).toLocaleString('fr-FR') + suffix;
      if (cur >= target) clearInterval(iv);
    }, 24);
  });
}
const statsObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) { animateCounters(); statsObs.disconnect(); }
}, { threshold: 0.5 });
const statsEl = document.querySelector('.hero__stats');
if (statsEl) statsObs.observe(statsEl);