/* ============================================
   IKJOT KOUR PORTFOLIO — SCRIPT.JS
   Interactions: Cursor, Scroll Reveal,
   Counter, Nav, Parallax, Particles
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── CUSTOM CURSOR ─────────────────────── */
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left  = mouseX + 'px';
    dot.style.top   = mouseY + 'px';
  });

  const lerp = (a, b, t) => a + (b - a) * t;
  const animateCursor = () => {
    ringX = lerp(ringX, mouseX, 0.12);
    ringY = lerp(ringY, mouseY, 0.12);
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateCursor);
  };
  animateCursor();

  // Cursor expand on links/buttons
  document.querySelectorAll('a, button, .project-card, .skill-group, .contact-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width  = '52px';
      ring.style.height = '52px';
      ring.style.opacity = '0.8';
      ring.style.mixBlendMode = 'difference';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width  = '32px';
      ring.style.height = '32px';
      ring.style.opacity = '0.5';
      ring.style.mixBlendMode = '';
    });
  });


  /* ── NAV SCROLL ────────────────────────── */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });


  /* ── HAMBURGER MENU ────────────────────── */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  let menuOpen = false;

  hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    const spans = hamburger.querySelectorAll('span');
    if (menuOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  document.querySelectorAll('.mob-link').forEach(link => {
    link.addEventListener('click', () => {
      menuOpen = false;
      mobileMenu.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });


  /* ── SCROLL REVEAL ─────────────────────── */
  const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-fade');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  reveals.forEach(el => revealObserver.observe(el));

  // Hero animations on load
  setTimeout(() => {
    document.querySelectorAll('.hero .reveal-up, .hero .reveal-fade').forEach(el => {
      el.classList.add('visible');
    });
  }, 100);


  /* ── COUNTER ANIMATION ─────────────────── */
  const counters = document.querySelectorAll('.stat-num[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        counterObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const isDecimal = target % 1 !== 0;
    const duration = 1800;
    const steps = 60;
    const stepTime = duration / steps;
    let current = 0;
    const increment = target / steps;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = isDecimal ? current.toFixed(2) : Math.floor(current);
    }, stepTime);
  }

  counters.forEach(c => counterObserver.observe(c));


  /* ── PARALLAX ORBS ─────────────────────── */
  const orbs = document.querySelectorAll('.hero-orb');
  window.addEventListener('mousemove', e => {
    const x = (e.clientX / window.innerWidth  - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    orbs.forEach((orb, i) => {
      const factor = (i + 1) * 0.4;
      orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });


  /* ── ACTIVE NAV LINK ────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => a.style.color = '');
        const active = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
        if (active) active.style.color = 'var(--cyan)';
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => activeObserver.observe(s));


  /* ── TILT EFFECT ON PROJECT CARDS ─────── */
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 12;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * -12;
      card.style.transform = `translateY(-8px) rotateX(${y}deg) rotateY(${x}deg)`;
      card.style.transition = 'transform 0.1s';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.4s cubic-bezier(0.16,1,0.3,1), border-color 0.3s, box-shadow 0.3s';
    });
  });


  /* ── TYPING TAGLINE ─────────────────────── */
  const tagline = document.querySelector('.hero-tagline');
  if (tagline) {
    const text = tagline.textContent;
    tagline.textContent = '';
    let i = 0;
    const type = () => {
      if (i < text.length) {
        tagline.textContent += text[i++];
        setTimeout(type, 40);
      } else {
        tagline.style.borderRight = 'none';
      }
    };
    tagline.style.borderRight = '2px solid var(--cyan)';
    setTimeout(type, 1200);
  }


  /* ── GLITCH HOVER ON LOGO ──────────────── */
  const logo = document.querySelector('.nav-logo');
  if (logo) {
    logo.addEventListener('mouseenter', () => {
      logo.style.animation = 'glitch 0.4s steps(2) 1';
    });
    logo.addEventListener('animationend', () => {
      logo.style.animation = '';
    });
  }

  // Inject glitch keyframe
  const style = document.createElement('style');
  style.textContent = `
    @keyframes glitch {
      0%  { text-shadow: 2px 0 var(--cyan), -2px 0 #ff00ff; }
      25% { text-shadow: -2px 0 var(--cyan), 2px 0 #ff00ff; clip-path: inset(10% 0 80% 0); }
      50% { text-shadow: 2px 2px var(--cyan); clip-path: inset(50% 0 30% 0); }
      75% { text-shadow: -2px -2px #ff00ff; clip-path: inset(20% 0 60% 0); }
      100%{ text-shadow: none; clip-path: none; }
    }
  `;
  document.head.appendChild(style);


  /* ── SKILL PILLS STAGGER ─────────────────── */
  document.querySelectorAll('.skill-pills').forEach(container => {
    const pills = container.querySelectorAll('span');
    pills.forEach((pill, i) => {
      pill.style.transitionDelay = `${i * 40}ms`;
    });
  });


  /* ── SMOOTH SCROLL FOR ALL ANCHOR LINKS ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });


  /* ── PAGE LOAD ANIMATION ─────────────────── */
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });

});