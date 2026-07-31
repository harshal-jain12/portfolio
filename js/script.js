// ===== Role rotator =====
const roles = [
  "Java Full Stack applications",
  ".NET Full Stack solutions",
  "reliable database systems",
  "healthcare IT platforms",
  "well-tested software"
];
const roleEl = document.getElementById('roleRotator');
let roleIndex = 0;
if (roleEl) {
  setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleEl.style.opacity = 0;
    setTimeout(() => {
      roleEl.textContent = roles[roleIndex];
      roleEl.style.opacity = 1;
    }, 250);
  }, 2600);
  roleEl.style.transition = 'opacity .25s ease';
}

// ===== Resume dropdowns =====
function wireDropdown(btnId, menuId) {
  const btn = document.getElementById(btnId);
  const menu = document.getElementById(menuId);
  if (!btn || !menu) return;
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    document.querySelectorAll('.resume-menu.open').forEach(m => { if (m !== menu) m.classList.remove('open'); });
    menu.classList.toggle('open');
  });
}
wireDropdown('resumeBtn', 'resumeMenu');
wireDropdown('resumeBtnHero', 'resumeMenuHero');
document.addEventListener('click', () => {
  document.querySelectorAll('.resume-menu.open').forEach(m => m.classList.remove('open'));
});

// ===== Mobile nav =====
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
if (burger && navLinks) {
  burger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}

// ===== Scroll reveal =====
const revealTargets = document.querySelectorAll('.section, .proj-card, .tl-item, .exp-card, .cert, .contact-card');
revealTargets.forEach(el => { el.style.opacity = 0; el.style.transform = 'translateY(16px)'; el.style.transition = 'opacity .6s ease, transform .6s ease'; });

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach(el => observer.observe(el));
