/* ==========================================================================
   Shivangi Maurya — Portfolio Interactivity & Smooth 60fps Animations
   Vanilla JS only, zero external dependencies, respects prefers-reduced-motion
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Scroll Progress Bar & Active Navigation Highlight
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById('scroll-progress');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = Math.min(100, (scrollTop / docHeight) * 100) + '%';
    }

    let currentId = '';
    sections.forEach(function (sec) {
      if (scrollTop >= sec.offsetTop - 140) {
        currentId = sec.id;
      }
    });

    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === '#' + currentId);
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-links');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Typing Animation for Hero Tagline
     ------------------------------------------------------------------------ */
  const typingEl = document.getElementById('typing-text');
  if (typingEl && !prefersReducedMotion) {
    const fullText = typingEl.getAttribute('data-text') || typingEl.textContent.trim();
    let index = 0;
    typingEl.textContent = '';

    function typeNext() {
      if (index <= fullText.length) {
        typingEl.textContent = fullText.slice(0, index);
        index += 1;
        window.setTimeout(typeNext, 32);
      }
    }
    typeNext();
  }

  /* ------------------------------------------------------------------------
     4. Scroll Reveal & Skill Progress Bar Animation (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealSections = document.querySelectorAll('.reveal');
  const meterFills = document.querySelectorAll('.meter-fill');

  revealSections.forEach(function (sec) {
    sec.querySelectorAll('.stagger-item').forEach(function (item, idx) {
      item.style.setProperty('--stagger', String(idx));
    });
  });

  function animateMetersIn(container) {
    container.querySelectorAll('.meter-fill').forEach(function (bar) {
      const target = bar.getAttribute('data-width');
      if (target) bar.style.width = target;
    });
  }

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealSections.forEach(function (sec) { sec.classList.add('is-visible'); });
    meterFills.forEach(function (bar) {
      bar.style.width = bar.getAttribute('data-width') || '85%';
    });
  } else {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            animateMetersIn(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealSections.forEach(function (sec) { observer.observe(sec); });
  }

  /* ------------------------------------------------------------------------
     5. Subtle 3D Card Tilt on Hover
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion) {
    document.querySelectorAll('.tilt-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform =
          'perspective(800px) rotateX(' + (-y * 4).toFixed(2) + 'deg) rotateY(' + (x * 4).toFixed(2) + 'deg) translateY(-4px)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Floating Particles in Hero Background
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('hero-particles');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    const particles = [];
    const count = 28;

    function resizeCanvas() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.8,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        color: i % 2 === 0 ? 'rgba(192, 132, 252, 0.45)' : 'rgba(56, 189, 248, 0.4)'
      });
    }

    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });
      window.requestAnimationFrame(drawParticles);
    }
    drawParticles();
  }

  /* ------------------------------------------------------------------------
     7. Certificate Lightbox Modal (Click + Esc + Backdrop Close)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('cert-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalIssuer = document.getElementById('modal-issuer');
  const modalClose = document.getElementById('modal-close');

  function openModal(src, title, issuer) {
    if (!modal) return;
    modalImg.src = src;
    modalImg.alt = title;
    modalTitle.textContent = title;
    modalIssuer.textContent = issuer;
    modal.hidden = false;
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    modalImg.src = '';
  }

  document.querySelectorAll('.cert-card').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(
        btn.getAttribute('data-cert-src'),
        btn.getAttribute('data-cert-title'),
        btn.getAttribute('data-cert-issuer')
      );
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeModal();
    }
  });

  /* ------------------------------------------------------------------------
     8. Static Contact Form Feedback
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        formStatus.textContent = 'Please fill in your name, valid email, and message.';
        return;
      }
      formStatus.textContent = 'Thanks for reaching out! Use the email link to send directly.';
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     9. Locked Academic Result Modal (PIN Protected)
     ------------------------------------------------------------------------ */
  const RESULT_PIN = '2027';
  const ACADEMIC_RESULTS = {
    '12th': {
      title: 'Class XII — Intermediate (2023)',
      meta: 'UP Board · M Islamia Girls Inter College, Ayodhya · 320 / 500 (First Division)',
      rows: [
        ['General Hindi', '83 / 100', 'Distinction'],
        ['English', '80 / 100', 'Distinction'],
        ['Mathematics', '33 / 100', 'Passed'],
        ['Physics', '53 / 100', 'Passed'],
        ['Chemistry', '71 / 100', 'Passed'],
        ['Moral, Yoga, Sports & P.Ed.', '95 / 100', 'Grade A']
      ]
    },
    '10th': {
      title: 'Class X — High School (2021)',
      meta: 'UP Board · M Islamia Girls Inter College, Ayodhya · 431 / 600 (71.8%)',
      rows: [
        ['Hindi', '66 / 100', 'B2'],
        ['English', '64 / 100', 'B2'],
        ['Mathematics', '66 / 100', 'B2'],
        ['Science', '63 / 100', 'B2'],
        ['Social Science', '78 / 100', 'B1'],
        ['Drawing', '94 / 100', 'A1']
      ]
    }
  };

  const lockModal = document.getElementById('result-lock-modal');
  const lockClose = document.getElementById('lock-modal-close');
  const lockGate = document.getElementById('lock-gate');
  const lockForm = document.getElementById('lock-form');
  const lockPinInput = document.getElementById('lock-pin-input');
  const lockError = document.getElementById('lock-error');
  const lockUnlockedView = document.getElementById('lock-unlocked-view');
  const unlockedTitle = document.getElementById('unlocked-title');
  const unlockedMeta = document.getElementById('unlocked-meta');
  const unlockedRows = document.getElementById('unlocked-rows');
  let activeResultId = null;

  function openLockModal(resultId) {
    if (!lockModal || !ACADEMIC_RESULTS[resultId]) return;
    activeResultId = resultId;
    lockGate.hidden = false;
    lockUnlockedView.hidden = true;
    lockError.textContent = '';
    lockPinInput.value = '';
    lockModal.hidden = false;
    lockPinInput.focus();
  }

  function closeLockModal() {
    if (!lockModal) return;
    lockModal.hidden = true;
    lockPinInput.value = '';
    lockError.textContent = '';
    activeResultId = null;
  }

  document.querySelectorAll('.lock-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openLockModal(btn.getAttribute('data-result-id'));
    });
  });

  if (lockForm) {
    lockForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const entered = lockPinInput.value.trim();
      if (entered !== RESULT_PIN) {
        lockError.textContent = 'Incorrect PIN. Please try again.';
        lockPinInput.focus();
        return;
      }
      const data = ACADEMIC_RESULTS[activeResultId];
      if (!data) return;
      unlockedTitle.textContent = data.title;
      unlockedMeta.textContent = data.meta;
      unlockedRows.innerHTML = '';
      data.rows.forEach(function (row) {
        const tr = document.createElement('tr');
        row.forEach(function (cell) {
          const td = document.createElement('td');
          td.textContent = cell;
          tr.appendChild(td);
        });
        unlockedRows.appendChild(tr);
      });
      lockGate.hidden = true;
      lockUnlockedView.hidden = false;
    });
  }

  if (lockClose) lockClose.addEventListener('click', closeLockModal);
  if (lockModal) {
    lockModal.addEventListener('click', function (e) {
      if (e.target === lockModal) closeLockModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lockModal && !lockModal.hidden) {
      closeLockModal();
    }
  });
})();
