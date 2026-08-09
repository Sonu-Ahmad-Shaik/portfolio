// ============================================
//  PORTFOLIO — Shared JavaScript
//  Sonu Ahmad Shaik
// ============================================

/* ---- Custom Cursor ---- */
function initCursor() {
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  document.querySelectorAll('a, button, .glass-card, .btn, .nav-link, input, textarea').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
  });
}

/* ---- Particle Canvas ---- */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  const PARTICLE_COUNT = 80;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.5 + 0.1,
      color: Math.random() > 0.5 ? '108,99,255' : '0,212,255'
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
      ctx.fill();

      // Lines between close particles
      particles.slice(i + 1).forEach(p2 => {
        const dx = p.x - p2.x, dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(108,99,255,${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });
    });
    requestAnimationFrame(draw);
  }
  draw();
}

/* ---- Navbar Scroll Effect ---- */
function initNavbar() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
}

/* ---- Mobile Menu ---- */
function initMobileMenu() {
  const btn    = document.getElementById('nav-menu-btn');
  const mobile = document.getElementById('mobile-nav');
  if (!btn || !mobile) return;
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    mobile.classList.toggle('open');
    document.body.style.overflow = mobile.classList.contains('open') ? 'hidden' : '';
  });
  mobile.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      btn.classList.remove('open');
      mobile.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ---- Scroll Reveal ---- */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  els.forEach(el => io.observe(el));
}

/* ---- Counter Animation ---- */
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el     = e.target;
      const target = parseFloat(el.dataset.count);
      const isFloat= el.dataset.count.includes('.');
      const suffix = el.dataset.suffix || '';
      const duration = 2000;
      const start = performance.now();
      function update(now) {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 4);
        const val = eased * target;
        el.textContent = (isFloat ? val.toFixed(1) : Math.round(val)) + suffix;
        if (t < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
      io.unobserve(el);
    });
  }, { threshold: 0.8 });
  counters.forEach(c => io.observe(c));
}

/* ---- Active Nav Link ---- */
function setActiveNavLink() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ---- Typing Effect ---- */
function initTyping(elementId, words, speed = 80, pause = 1800) {
  const el = document.getElementById(elementId);
  if (!el) return;
  let wordIdx = 0, charIdx = 0, deleting = false;
  function type() {
    const word = words[wordIdx];
    el.textContent = deleting ? word.slice(0, charIdx--) : word.slice(0, ++charIdx);
    let delay = deleting ? speed / 2 : speed;
    if (!deleting && charIdx === word.length) { deleting = true; delay = pause; }
    else if (deleting && charIdx === 0) { deleting = false; wordIdx = (wordIdx + 1) % words.length; delay = 300; }
    setTimeout(type, delay);
  }
  type();
}

/* ---- Tilt Effect on Cards ---- */
function initTilt() {
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ---- Custom Select (readable on dark theme / Windows) ---- */
function initCustomSelects() {
  document.querySelectorAll('select.form-input, select.form-select').forEach((select) => {
    if (select.dataset.customized === 'true') return;
    select.dataset.customized = 'true';

    const wrapper = document.createElement('div');
    wrapper.className = 'custom-select';
    select.parentNode.insertBefore(wrapper, select);
    wrapper.appendChild(select);

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'custom-select-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');

    const label = document.createElement('span');
    label.className = 'custom-select-label';

    const chevron = document.createElement('span');
    chevron.className = 'custom-select-chevron';
    chevron.setAttribute('aria-hidden', 'true');

    trigger.appendChild(label);
    trigger.appendChild(chevron);

    const menu = document.createElement('ul');
    menu.className = 'custom-select-menu';
    menu.setAttribute('role', 'listbox');

    function syncFromSelect() {
      const selected = select.options[select.selectedIndex];
      const text = selected ? selected.textContent : '';
      const isPlaceholder = !selected || selected.value === '';
      label.textContent = text || 'Select an option...';
      label.classList.toggle('is-placeholder', isPlaceholder);

      menu.querySelectorAll('.custom-select-option').forEach((opt) => {
        opt.classList.toggle('selected', opt.dataset.value === select.value);
      });
    }

    Array.from(select.options).forEach((opt) => {
      const item = document.createElement('li');
      item.className = 'custom-select-option';
      item.setAttribute('role', 'option');
      item.dataset.value = opt.value;
      item.textContent = opt.textContent;
      item.tabIndex = -1;
      item.addEventListener('click', () => {
        select.value = opt.value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        syncFromSelect();
        closeMenu();
        trigger.focus();
      });
      menu.appendChild(item);
    });

    function openMenu() {
      document.querySelectorAll('.custom-select.open').forEach((el) => {
        if (el !== wrapper) el.classList.remove('open');
      });
      wrapper.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
    }

    function closeMenu() {
      wrapper.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
    }

    trigger.addEventListener('click', () => {
      wrapper.classList.contains('open') ? closeMenu() : openMenu();
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openMenu();
        const current = menu.querySelector('.custom-select-option.selected') || menu.querySelector('.custom-select-option');
        current?.focus();
      }
    });

    menu.addEventListener('keydown', (e) => {
      const items = Array.from(menu.querySelectorAll('.custom-select-option'));
      const idx = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        items[Math.min(idx + 1, items.length - 1)]?.focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        items[Math.max(idx - 1, 0)]?.focus();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        document.activeElement?.click();
      } else if (e.key === 'Escape') {
        closeMenu();
        trigger.focus();
      }
    });

    select.addEventListener('change', syncFromSelect);
    select.form?.addEventListener('reset', () => {
      setTimeout(syncFromSelect, 0);
    });

    wrapper.appendChild(trigger);
    wrapper.appendChild(menu);
    syncFromSelect();
  });

  document.addEventListener('click', (e) => {
    document.querySelectorAll('.custom-select.open').forEach((el) => {
      if (!el.contains(e.target)) el.classList.remove('open');
    });
  });
}

/* ---- Toast Notification ---- */
function showToast(msg, type = 'success') {
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ';
  toast.innerHTML = `<span class="toast-icon toast-${type}">${icon}</span> ${msg}`;
  toast.style.cssText = `
    position:fixed; bottom:2rem; right:2rem; z-index:99999;
    background:rgba(10,22,40,0.95); border:1px solid rgba(255,255,255,0.1);
    border-radius:12px; padding:1rem 1.5rem;
    display:flex; align-items:center; gap:0.75rem;
    font-size:0.9rem; font-family:'Outfit',sans-serif; color:#f0f4ff;
    box-shadow:0 8px 32px rgba(0,0,0,0.4);
    transform:translateX(120%); transition:transform 0.4s cubic-bezier(0.4,0,0.2,1);
    backdrop-filter:blur(20px);
  `;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.style.transform = 'none');
  setTimeout(() => {
    toast.style.transform = 'translateX(120%)';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

/* ---- Initialize everything ---- */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initParticles();
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  animateCounters();
  setActiveNavLink();
  initTilt();
  initCustomSelects();
});
