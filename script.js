// ===== LOADER =====
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hide'), 600);
});

// ===== SCROLL REVEAL (IntersectionObserver) =====
const revealEls = document.querySelectorAll('[data-aos]');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// ===== SCROLL PROGRESS BAR =====
const progressBar = document.getElementById('progressBar');
function updateProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + '%';
}

// ===== DOT NAV ACTIVE STATE =====
const dots = document.querySelectorAll('.dot-nav .dot');
const sections = Array.from(dots).map(d => document.querySelector(d.getAttribute('href')));

function updateDotNav() {
  let activeIndex = 0;
  sections.forEach((sec, i) => {
    if (sec && sec.getBoundingClientRect().top <= window.innerHeight * 0.5) {
      activeIndex = i;
    }
  });
  dots.forEach((d, i) => d.classList.toggle('active', i === activeIndex));
}

window.addEventListener('scroll', () => {
  updateProgress();
  updateDotNav();
}, { passive: true });
updateProgress();
updateDotNav();

// ===== PETALS =====
const petalsContainer = document.getElementById('petals');
const PETAL_COUNT = window.innerWidth < 700 ? 10 : 20;
for (let i = 0; i < PETAL_COUNT; i++) {
  const petal = document.createElement('div');
  petal.className = 'petal';
  const left = Math.random() * 100;
  const duration = 10 + Math.random() * 10;
  const delay = Math.random() * 12;
  const size = 8 + Math.random() * 10;
  petal.style.left = left + 'vw';
  petal.style.width = size + 'px';
  petal.style.height = size + 'px';
  petal.style.animationDuration = duration + 's';
  petal.style.animationDelay = delay + 's';
  petal.style.opacity = (0.4 + Math.random() * 0.5).toFixed(2);
  petalsContainer.appendChild(petal);
}

// ===== MUSIC TOGGLE =====
const musicBtn = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');
let isPlaying = false;
musicBtn.addEventListener('click', () => {
  if (isPlaying) {
    bgMusic.pause();
    musicBtn.classList.remove('playing');
  } else {
    bgMusic.play().catch(() => {});
    musicBtn.classList.add('playing');
  }
  isPlaying = !isPlaying;
});

// ===== COUNTDOWN TIMER =====
const weddingDate = new Date('2027-02-14T19:00:00').getTime();
const cdDays = document.getElementById('cd-days');
const cdHours = document.getElementById('cd-hours');
const cdMins = document.getElementById('cd-mins');
const cdSecs = document.getElementById('cd-secs');

function pad(n) { return String(n).padStart(2, '0'); }

function tickCountdown() {
  const now = Date.now();
  const diff = weddingDate - now;
  if (diff <= 0) {
    cdDays.textContent = cdHours.textContent = cdMins.textContent = cdSecs.textContent = '00';
    return;
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  cdDays.textContent = pad(days);
  cdHours.textContent = pad(hours);
  cdMins.textContent = pad(mins);
  cdSecs.textContent = pad(secs);
}
tickCountdown();
setInterval(tickCountdown, 1000);

// ===== PARALLAX ON HERO =====
const heroBg = document.querySelector('.hero-bg');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (heroBg) heroBg.style.transform = `translateY(${y * 0.25}px)`;
}, { passive: true });

// ===== RSVP FORM (client-side only) =====
const rsvpForm = document.getElementById('rsvpForm');
const formSuccess = document.getElementById('formSuccess');
rsvpForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formSuccess.classList.add('show');
  rsvpForm.querySelectorAll('input, select, textarea').forEach(el => el.disabled = true);
  rsvpForm.querySelector('button').textContent = 'RSVP Sent';
});
