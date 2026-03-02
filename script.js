// ── CUSTOM CURSOR ──────────────────────────────────
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
  setTimeout(() => {
    ring.style.left = e.clientX + 'px';
    ring.style.top  = e.clientY + 'px';
  }, 80);
});

document.querySelectorAll('a, button, .skill-card, .project-card, .contact__link-item, .filter-btn').forEach(el => {
  el.addEventListener('mouseenter', () => ring.classList.add('hover'));
  el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
});

// ── NAVBAR SCROLL ───────────────────────────────────
const nav = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
  updateActiveLink();
});

// ── ACTIVE NAV LINK ─────────────────────────────────
function updateActiveLink() {
  const sections = ['home', 'about-section', 'portfolio', 'about', 'contact'];
  const links = document.querySelectorAll('.navbar__links a');
  let current = 'home';

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 100) current = id;
  });

  links.forEach(l => {
    const href = l.getAttribute('href').replace('#', '');
    l.classList.toggle('active', href === current);
  });
}

// ── HAMBURGER MENU ──────────────────────────────────
const ham = document.getElementById('hamburger');
const mob = document.getElementById('mobileMenu');

ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  mob.classList.toggle('open');
  document.body.style.overflow = mob.classList.contains('open') ? 'hidden' : '';
});

function closeMenu() {
  ham.classList.remove('open');
  mob.classList.remove('open');
  document.body.style.overflow = '';
}

// ── SCROLL REVEAL ───────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .skill-card').forEach(el => observer.observe(el));

// ── PORTFOLIO FILTER ────────────────────────────────
function filterProjects(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const cards = document.querySelectorAll('.project-card');
  cards.forEach(card => {
    const match = cat === 'all' || card.dataset.cat === cat;
    card.style.transition = 'opacity 0.3s, transform 0.3s';
    card.style.opacity = match ? '1' : '0.2';
    card.style.transform = match ? '' : 'scale(0.97)';
    card.style.pointerEvents = match ? 'auto' : 'none';
  });
}

// ── CONTACT FORM ────────────────────────────────────
function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  btn.textContent = 'Mengirim...';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = '✓ Pesan Terkirim!';
    btn.style.background = 'linear-gradient(135deg, #00b894, #00cec9)';

    setTimeout(() => {
      btn.textContent = 'Kirim Pesan ↗';
      btn.style.background = '';
      btn.disabled = false;
      e.target.reset();
    }, 3000);
  }, 1500);
}

// ── SMOOTH SCROLL ───────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ── COUNTER ANIMATION ───────────────────────────────
const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const stats = entry.target.querySelectorAll('.stat__num');
      const targets = [25, 3, 18];

      stats.forEach((el, i) => {
        const num = targets[i];
        let c = 0;
        const step = num / 40;
        const interval = setInterval(() => {
          c = Math.min(c + step, num);
          el.childNodes[0].textContent = Math.floor(c);
          if (c >= num) clearInterval(interval);
        }, 35);
      });

      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero__stats');
if (heroStats) statsObserver.observe(heroStats);
