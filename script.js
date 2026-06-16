document.body.classList.add('intro-active');

/* =========================================================
   INTRO: Rose bloom -> fall -> curtains open -> hero reveal
========================================================= */
function runIntro() {
  const overlay = document.getElementById('introOverlay');
  const rose = document.getElementById('introRose');
  const curtainL = document.querySelector('.curtain-left');
  const curtainR = document.querySelector('.curtain-right');

  setTimeout(() => rose.classList.add('bloom'), 150);

  setTimeout(() => {
    rose.classList.remove('bloom');
    rose.classList.add('fall');
    curtainL.classList.add('open');
    curtainR.classList.add('open');
  }, 1350);

  setTimeout(() => {
    overlay.classList.add('done');
    document.body.classList.remove('intro-active');
    startPetals();
  }, 2900);
}
runIntro();

/* ===== SCROLL REVEAL (IntersectionObserver) ===== */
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

/* ===== SCROLL PROGRESS BAR ===== */
const progressBar = document.getElementById('progressBar');
function updateProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + '%';
}

/* ===== DOT NAV ACTIVE STATE ===== */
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

/* =========================================================
   ROSE PETALS - varied, continuous, building up flow
========================================================= */
const petalsContainer = document.getElementById('petals');
const petalPaths = [
  'M50 50 C20 35 15 5 50 0 C85 5 80 35 50 50 Z',
  'M50 50 C15 45 0 65 10 95 C40 100 55 75 50 50 Z',
  'M50 50 C85 45 100 65 90 95 C60 100 45 75 50 50 Z'
];
const fallAnims = ['fallA', 'fallB', 'fallC'];
let activePetals = 0;
const MAX_PETALS = 36;

function spawnPetal() {
  if (activePetals >= MAX_PETALS) return;
  activePetals++;
  const petal = document.createElement('div');
  petal.className = 'petal';
  const size = 14 + Math.random() * 20;
  const left = Math.random() * 100;
  const duration = 7 + Math.random() * 8;
  const anim = fallAnims[Math.floor(Math.random() * fallAnims.length)];
  const pathD = petalPaths[Math.floor(Math.random() * petalPaths.length)];
  const hue = Math.random() > 0.5 ? '#c81d3a' : '#9c1530';

  petal.style.left = left + 'vw';
  petal.style.width = size + 'px';
  petal.style.height = size + 'px';
  petal.style.animationName = anim;
  petal.style.animationDuration = duration + 's';
  petal.style.opacity = (0.7 + Math.random() * 0.3).toFixed(2);

  petal.innerHTML = `<svg viewBox="0 0 100 100"><defs>
      <linearGradient id="pg${activePetals}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ff6b81"/>
        <stop offset="100%" stop-color="${hue}"/>
      </linearGradient>
    </defs><path d="${pathD}" fill="url(#pg${activePetals})"/></svg>`;

  petal.addEventListener('animationend', () => {
    petal.remove();
    activePetals--;
  });

  petalsContainer.appendChild(petal);
}

let petalRate = 900;
function petalLoop() {
  spawnPetal();
  petalRate = Math.max(180, petalRate - 25);
  setTimeout(petalLoop, petalRate);
}
function startPetals() {
  // gentle burst variation: occasionally spawn a few at once
  petalLoop();
  setInterval(() => {
    const burst = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < burst; i++) {
      setTimeout(spawnPetal, i * 120);
    }
  }, 2600);
}

/* ===== MUSIC TOGGLE: play wedding tune, then mute / unmute ===== */
const musicBtn = document.getElementById('musicToggle');
const musicIcon = musicBtn.querySelector('.music-icon');
const bgMusic = document.getElementById('bgMusic');
let started = false;

function setMusicUI(muted) {
  musicIcon.textContent = muted ? '🔇' : '♪';
  musicBtn.classList.toggle('playing', !muted);
  musicBtn.classList.toggle('muted', muted);
  const label = muted ? 'Unmute wedding tune' : 'Mute wedding tune';
  musicBtn.setAttribute('aria-label', label);
  musicBtn.title = label;
}

musicBtn.addEventListener('click', () => {
  if (!started) {
    started = true;
    bgMusic.muted = false;
    bgMusic.volume = 0.7;
    bgMusic.play().catch(() => {});
    setMusicUI(false);
    return;
  }
  bgMusic.muted = !bgMusic.muted;
  setMusicUI(bgMusic.muted);
});

/* ===== COUNTDOWN TIMER ===== */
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

/* =========================================================
   SCRATCH TO REVEAL
========================================================= */
(function initScratch() {
  const wrap = document.querySelector('.scratch-wrap');
  const canvas = document.getElementById('scratchCanvas');
  if (!wrap || !canvas) return;
  const ctx = canvas.getContext('2d');
  let revealed = false;
  let isDrawing = false;
  let lastPoint = null;

  function sizeCanvas() {
    const rect = wrap.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    paintFoil();
  }

  function paintFoil() {
    const w = canvas.width, h = canvas.height;
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#e8cf9c');
    grad.addColorStop(0.5, '#c9a45c');
    grad.addColorStop(1, '#9c7a3d');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1;
    for (let i = 0; i < w + h; i += 14) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(0, i);
      ctx.stroke();
    }

    ctx.fillStyle = '#5a1f2b';
    ctx.font = `600 ${Math.max(16, w * 0.055)}px 'Marcellus', serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SCRATCH TO REVEAL', w / 2, h / 2 - 10);
    ctx.font = `400 ${Math.max(12, w * 0.035)}px 'Cormorant Garamond', serif`;
    ctx.fillText('our wedding date', w / 2, h / 2 + 20);
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const point = e.touches ? e.touches[0] : e;
    return { x: point.clientX - rect.left, y: point.clientY - rect.top };
  }

  function scratchAt(x, y) {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
    if (lastPoint) {
      ctx.lineWidth = 50;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(lastPoint.x, lastPoint.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    lastPoint = { x, y };
  }

  function checkCleared() {
    if (revealed) return;
    const w = canvas.width, h = canvas.height;
    const step = 10;
    let total = 0, cleared = 0;
    const data = ctx.getImageData(0, 0, w, h).data;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        total++;
        const idx = (y * w + x) * 4 + 3;
        if (data[idx] < 50) cleared++;
      }
    }
    if (total > 0 && cleared / total > 0.5) {
      revealed = true;
      canvas.classList.add('cleared');
      triggerFireworks();
    }
  }

  function startScratch(e) {
    isDrawing = true;
    lastPoint = null;
    const p = getPos(e);
    scratchAt(p.x, p.y);
  }
  function moveScratch(e) {
    if (!isDrawing || revealed) return;
    e.preventDefault();
    const p = getPos(e);
    scratchAt(p.x, p.y);
    checkCleared();
  }
  function endScratch() {
    isDrawing = false;
    lastPoint = null;
  }

  canvas.addEventListener('mousedown', startScratch);
  canvas.addEventListener('mousemove', moveScratch);
  canvas.addEventListener('mouseup', endScratch);
  canvas.addEventListener('mouseleave', endScratch);
  canvas.addEventListener('touchstart', startScratch, { passive: true });
  canvas.addEventListener('touchmove', moveScratch, { passive: false });
  canvas.addEventListener('touchend', endScratch);

  window.addEventListener('resize', () => { if (!revealed) sizeCanvas(); });
  sizeCanvas();
})();

/* =========================================================
   FIREWORKS PARTICLE SYSTEM
========================================================= */
function triggerFireworks() {
  const canvas = document.getElementById('fireworksCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.classList.add('active');

  const colors = ['#ff5e7e', '#ffd166', '#c9a45c', '#ff8fa3', '#fff5e1', '#e63946'];
  let particles = [];
  let launches = 0;
  const maxLaunches = 6;
  let running = true;

  function explode(x, y) {
    const count = 50 + Math.floor(Math.random() * 30);
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      const speed = 2 + Math.random() * 4;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color,
        size: 1.5 + Math.random() * 2
      });
    }
  }

  function launchOne() {
    if (launches >= maxLaunches) return;
    launches++;
    const x = canvas.width * (0.15 + Math.random() * 0.7);
    const targetY = canvas.height * (0.15 + Math.random() * 0.35);
    let curY = canvas.height;
    const rocket = { x, y: curY };
    const riser = setInterval(() => {
      rocket.y -= 18;
      if (rocket.y <= targetY) {
        clearInterval(riser);
        explode(rocket.x, rocket.y);
      }
    }, 16);
    if (launches < maxLaunches) {
      setTimeout(launchOne, 350 + Math.random() * 400);
    }
  }
  launchOne();

  function frame() {
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'source-over';

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04;
      p.alpha -= 0.012;
      ctx.globalAlpha = Math.max(p.alpha, 0);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    particles = particles.filter(p => p.alpha > 0);

    if (running && (particles.length > 0 || launches < maxLaunches)) {
      requestAnimationFrame(frame);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.classList.remove('active');
      running = false;
    }
  }
  requestAnimationFrame(frame);
}

/* =========================================================
   VENUE 3D TILT + FALLBACK AUTOROTATE
========================================================= */
(function initVenue3D() {
  const stage = document.getElementById('venueStage');
  const card = document.getElementById('venueCard');
  if (!stage || !card) return;
  const supportsHover = window.matchMedia('(hover: hover)').matches;

  if (supportsHover) {
    stage.addEventListener('mousemove', (e) => {
      const rect = stage.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * 24;
      const rotateX = (0.5 - py) * 18;
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });
    stage.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  } else {
    let angle = 0;
    function autoRotate() {
      angle += 0.4;
      const rotateY = Math.sin(angle * Math.PI / 180) * 14;
      const rotateX = Math.cos(angle * Math.PI / 180) * 6;
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      requestAnimationFrame(autoRotate);
    }
    autoRotate();
  }
})();

/* =========================================================
   MENU FLIP CARDS
========================================================= */
document.querySelectorAll('.menu-card').forEach(card => {
  card.addEventListener('click', () => card.classList.toggle('flipped'));
});

/* ===== RSVP FORM (client-side only) ===== */
const rsvpForm = document.getElementById('rsvpForm');
const formSuccess = document.getElementById('formSuccess');
rsvpForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formSuccess.classList.add('show');
  rsvpForm.querySelectorAll('input, select, textarea').forEach(el => el.disabled = true);
  rsvpForm.querySelector('button').textContent = 'RSVP Sent';
});
