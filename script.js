// ==================== TYPING: NAME ====================
const nameText = "Varun Kumar S R";
const nameEl = document.getElementById('typed-name');
let ni = 0;
function typeName() {
  if (ni < nameText.length) {
    nameEl.textContent += nameText[ni++];
    setTimeout(typeName, 80);
  }
}
setTimeout(typeName, 600);

// ==================== TYPING: ROLE ====================
const roles = ["Embedded Engineer", "IoT Developer", "PCB Designer", "Security Researcher", "Hardware Builder"];
const roleEl = document.getElementById('typed-role');
let ri = 0, ci = 0, deleting = false;
function typeRole() {
  const current = roles[ri];
  if (!deleting) {
    roleEl.textContent = current.slice(0, ++ci);
    if (ci === current.length) {
      deleting = true;
      setTimeout(typeRole, 1900);
      return;
    }
  } else {
    roleEl.textContent = current.slice(0, --ci);
    if (ci === 0) {
      deleting = false;
      ri = (ri + 1) % roles.length;
    }
  }
  setTimeout(typeRole, deleting ? 48 : 85);
}
setTimeout(typeRole, 2600);

// ==================== NAVBAR SCROLL ====================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ==================== MOBILE HAMBURGER ====================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ==================== SCROLL REVEAL ====================
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const siblings = [...entry.target.parentElement.children];
      const index = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = `${(index % 3) * 0.1}s`;
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));

// ==================== ACTIVE NAV HIGHLIGHT ====================
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { threshold: 0.35 });
sections.forEach(s => sectionObserver.observe(s));

// ==================== PHOTO 3D TILT ====================
const photoScene = document.getElementById('photoScene');
const photoCard = document.getElementById('photo3d');
if (photoScene && photoCard) {
  photoScene.addEventListener('mousemove', e => {
    const r = photoScene.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    photoCard.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 10}deg) translateZ(30px)`;
  });
  photoScene.addEventListener('mouseleave', () => {
    photoCard.style.transition = 'transform 0.8s cubic-bezier(0.23,1,0.32,1)';
    photoCard.style.transform = 'rotateY(0) rotateX(0) translateZ(0)';
  });
  photoScene.addEventListener('mouseenter', () => {
    photoCard.style.transition = 'transform 0.15s ease';
  });
}

// ==================== CARD 3D TILT ====================
document.querySelectorAll('.skill-card, .pcard, .cert-card, .edu-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    const intensity = card.classList.contains('pcard') ? 6 : 3;
    card.style.transform = `translateY(-${intensity + 2}px) rotateX(${-y * intensity}deg) rotateY(${x * (intensity + 1)}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ==================== PARALLAX BLOBS ====================
window.addEventListener('mousemove', e => {
  const mx = (e.clientX / window.innerWidth - 0.5) * 2;
  const my = (e.clientY / window.innerHeight - 0.5) * 2;
  document.querySelectorAll('.amb').forEach((blob, i) => {
    const depth = (i + 1) * 0.6;
    blob.style.transform = `translate(${mx * depth * 8}px, ${my * depth * 6}px)`;
  });
});

// ==================== HERO GRID PARALLAX ====================
const heroGrid = document.querySelector('.hero-grid');
window.addEventListener('scroll', () => {
  if (heroGrid) heroGrid.style.transform = `translateY(${window.scrollY * 0.3}px)`;
});
