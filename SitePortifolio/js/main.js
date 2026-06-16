/* ═══════════════════════════════════════════════════
   PORTFOLIO JS
═══════════════════════════════════════════════════ */

// ANO NO FOOTER
document.querySelectorAll('#year').forEach(el => {
  el.textContent = new Date().getFullYear();
});

// ─── NAVBAR MOBILE TOGGLE ─────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = navToggle.querySelectorAll('span');
    navLinks.classList.contains('open')
      ? (spans[0].style.transform = 'rotate(45deg) translate(5px,5px)',
         spans[1].style.opacity   = '0',
         spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)')
      : (spans[0].style.transform = '',
         spans[1].style.opacity   = '',
         spans[2].style.transform = '');
  });

  // Fecha ao clicar em link
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.querySelectorAll('span').forEach(s => {
        s.style.transform = '';
        s.style.opacity   = '';
      });
    });
  });
}

// ─── REVEAL ON SCROLL ─────────────────────────────
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

// ─── SKILL BARS ANIMATION ─────────────────────────
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

skillFills.forEach(el => skillObserver.observe(el));

// ─── PROJECT FILTER ───────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeIn .3s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ─── CONTACT FORM → MAILTO ────────────────────────
const sendBtn = document.getElementById('sendBtn');

if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    const name    = document.getElementById('name')?.value.trim()    || '';
    const email   = document.getElementById('email')?.value.trim()   || '';
    const subject = document.getElementById('subject')?.value.trim() || 'Contato via portfólio';
    const message = document.getElementById('message')?.value.trim() || '';

    if (!name || !email || !message) {
      alert('Por favor, preencha Nome, E-mail e Mensagem.');
      return;
    }

    const body = `Olá! Meu nome é ${name} (${email}).\n\n${message}`;
    const mailto = `mailto:seuemail@exemplo.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    // ↑ SUBSTITUA seuemail@exemplo.com pelo seu e-mail real

    window.location.href = mailto;
  });
}

// ─── TYPEWRITER HOME ──────────────────────────────
const heroName = document.getElementById('heroName');

if (heroName) {
  const text = 'Lucas Henrique';      // ← SUBSTITUA pelo seu nome
  const cursor = heroName.querySelector('.cursor');
  let i = 0;

  heroName.textContent = '';
  heroName.appendChild(cursor);

  function type() {
    if (i < text.length) {
      heroName.insertBefore(document.createTextNode(text[i]), cursor);
      i++;
      setTimeout(type, 80 + Math.random() * 60);
    }
  }

  setTimeout(type, 400);
}

// ─── FADE IN CSS (injected) ───────────────────────
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);
