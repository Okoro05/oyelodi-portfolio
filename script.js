document.addEventListener('DOMContentLoaded', () => {

  /* ============================================
     Footer year
     ============================================ */
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ============================================
     Formspree contact form
     ============================================ */
  if (typeof window.formspree === 'function') {
    window.formspree('initForm', { formElement: '#contact-form', formId: 'mojgjrkz' });
  }

  /* ============================================
     Theme toggle (persists across visits)
     ============================================ */
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('oyelodi-theme');

  if (savedTheme) {
    root.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
    root.setAttribute('data-theme', 'light');
  }

  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', root.getAttribute('data-theme') === 'light' ? 'true' : 'false');
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      themeToggle.setAttribute('aria-pressed', next === 'light' ? 'true' : 'false');
      localStorage.setItem('oyelodi-theme', next);
    });
  }

  /* ============================================
     Nav: scrolled state + mobile burger
     ============================================ */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  const burger = document.getElementById('nav-burger');
  const navLinks = document.querySelector('.nav-links');
  if (burger && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove('mobile-open');
      navLinks.style.cssText = '';
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Open navigation menu');
    };
    burger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('mobile-open');
      navLinks.style.cssText = open
        ? 'display:flex; flex-direction:column; position:fixed; top:70px; right:5%; background:var(--bg-panel); border:1px solid var(--border); border-radius:16px; padding:20px 28px; gap:16px; z-index:99; box-shadow:0 18px 50px var(--shadow);'
        : '';
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) closeMenu();
    });
  }
  if (navLinks) {
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
        navLinks.style.cssText = '';
        if (burger) {
          burger.setAttribute('aria-expanded', 'false');
          burger.setAttribute('aria-label', 'Open navigation menu');
        }
      });
    });
  }

  /* ============================================
     Scroll-reveal (IntersectionObserver)
     ============================================ */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ============================================
     Animated stat counters
     ============================================ */
  const statNums = document.querySelectorAll('.stat-num');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      let current = 0;
      const duration = 1200;
      const start = performance.now();
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        current = Math.round(eased * target);
        el.textContent = current;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      statObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => statObserver.observe(el));

  /* ============================================
     Skill rings (SVG stroke animation)
     ============================================ */
  const rings = document.querySelectorAll('.ring');
  const CIRCUMFERENCE = 2 * Math.PI * 52; // r=52

  const ringObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const ring = entry.target;
      const percent = parseInt(ring.dataset.percent, 10);
      const fill = ring.querySelector('.ring-fill');
      const offset = CIRCUMFERENCE - (percent / 100) * CIRCUMFERENCE;
      fill.style.strokeDasharray = CIRCUMFERENCE;
      requestAnimationFrame(() => {
        fill.style.strokeDashoffset = offset;
      });
      ringObserver.unobserve(ring);
    });
  }, { threshold: 0.4 });
  rings.forEach(ring => ringObserver.observe(ring));

  /* ============================================
     Curated portfolio projects
     Add new projects here. Only add liveUrl after verifying deployment.
     ============================================ */
  const projects = [
    {
      title: 'AnemoScan IQA Monitor',
      category: 'Healthcare Technology · Image Quality Assessment',
      description: 'A browser-based image quality assessment dashboard that evaluates brightness, sharpness and contrast during conjunctival image capture, with saved capture records and quality feedback.',
      stack: ['React', 'TypeScript', 'TanStack Start', 'Tailwind CSS', 'Netlify'],
      repos: [{ label: 'Source Code', url: 'https://github.com/Okoro05/anemoscan-iqa-monitor9' }],
      status: 'Source available · Live demo to be verified'
    },
    {
      title: 'HemoVision Image Quality Scanner',
      category: 'Computer Vision · Browser Camera',
      description: 'A real-time camera quality tool that checks brightness, contrast and sharpness before an image is captured, with desktop and mobile camera support.',
      stack: ['React', 'JavaScript', 'Tailwind CSS', 'MediaDevices API', 'Canvas'],
      repos: [{ label: 'Source Code', url: 'https://github.com/Okoro05/Hemovision.dancing' }],
      status: 'Source available · Live demo to be verified'
    },
    {
      title: 'AnemoScan Binary Screening Platform',
      category: 'Healthcare Technology · Full-Stack Application',
      description: 'A multi-part screening application with a patient-facing frontend, FastAPI inference backend and separate administration portal. The backend uses an ONNX image classifier and stores scan records.',
      stack: ['React', 'FastAPI', 'Python', 'ONNX', 'PostgreSQL'],
      repos: [
        { label: 'Frontend', url: 'https://github.com/Okoro05/anemoscan-binary-frontend' },
        { label: 'Backend', url: 'https://github.com/Okoro05/anemoscan-binary-backend' },
        { label: 'Admin', url: 'https://github.com/Okoro05/anemoscan-admin' }
      ],
      status: 'Source available · Live demo to be verified'
    },
    {
      title: 'Education Enterprise Platform',
      category: 'Education Technology · Enterprise Software',
      description: 'A modular education management platform with role-based access, academic workflows, course registration, finance, hostel, library and notification modules.',
      stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'RBAC', 'REST API'],
      repos: [{ label: 'Implementation', url: 'https://github.com/Okoro05/edu-platform' }],
      status: 'Source available · Live demo to be verified'
    }
  ];

  const pinTrackElement = document.getElementById('pin-track');
  if (pinTrackElement) {
    pinTrackElement.innerHTML = projects.map((project, index) => {
      const repoLinks = project.repos.map(repo =>
        `<a class="project-link" href="${repo.url}" target="_blank" rel="noopener noreferrer">${repo.label} ↗</a>`
      ).join('');
      return `
        <article class="project-card">
          <div class="project-preview" aria-hidden="true">
            <div class="project-preview-top">
              <span class="project-preview-label">ÒYÈLÓDÌ / SELECTED SYSTEM</span>
              <span class="project-preview-code">0${index + 1}</span>
            </div>
            <div class="project-preview-line"></div>
            <div class="project-preview-bottom">
              <span class="project-preview-label">PROJECT PREVIEW</span>
              <span class="project-preview-mark">${project.title.split(/\\s+/).map(word => word[0]).slice(0, 2).join('').toUpperCase()}</span>
            </div>
          </div>
          <span class="project-index">${String(index + 1).padStart(2, '0')}</span>
          <h3>${project.title}</h3>
          <p class="project-tag">${project.category}</p>
          <p>${project.description}</p>
          <div class="project-stack">${project.stack.map(item => `<span>${item}</span>`).join('')}</div>
          <p class="project-status">${project.status}</p>
          <div class="project-actions">${repoLinks}</div>
        </article>`;
    }).join('') + `
      <article class="project-card project-card-cta">
        <span class="project-index">${String(projects.length + 1).padStart(2, '0')}</span>
        <h3>More projects coming</h3>
        <p>Explore additional experiments, software builds and creative work on GitHub.</p>
        <a href="https://github.com/Okoro05" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Visit GitHub ↗</a>
      </article>`;
  }

  /* ============================================
     Pinned horizontal-scroll project gallery
     ("scroll and the cards scrape across" effect)
     ============================================ */
  const pinWrap = document.getElementById('pin-wrap');
  const pinTrack = document.getElementById('pin-track');
  const pinStage = pinWrap ? pinWrap.querySelector('.pin-stage') : null;

  function setPinHeight() {
    if (!pinWrap || !pinTrack || !pinStage) return 0;
    const trackWidth = pinTrack.scrollWidth;
    const viewportWidth = pinStage.clientWidth;
    const scrollDistance = Math.max(trackWidth - viewportWidth, 0);
    // Pin section height = viewport height (sticky) + however far we need to scroll horizontally
    pinWrap.style.height = `${window.innerHeight + scrollDistance}px`;
    return scrollDistance;
  }

  let scrollDistance = setPinHeight();

  function updatePinTrack() {
    const rect = pinWrap.getBoundingClientRect();
    const start = rect.top;
    const total = pinWrap.offsetHeight - window.innerHeight;

    if (total <= 0 || scrollDistance <= 0) {
      pinTrack.style.transform = 'translateX(0)';
      return;
    }
    if (start <= 0 && start > -total) {
      const progress = Math.min(Math.max(-start / total, 0), 1);
      pinTrack.style.transform = `translateX(-${progress * scrollDistance}px)`;
    } else if (start > 0) {
      pinTrack.style.transform = 'translateX(0)';
    } else {
      pinTrack.style.transform = `translateX(-${scrollDistance}px)`;
    }
  }

  if (pinWrap && pinTrack && pinStage) {
    window.addEventListener('scroll', updatePinTrack, { passive: true });
    window.addEventListener('resize', () => {
      scrollDistance = setPinHeight();
      updatePinTrack();
    });
    updatePinTrack();
  }

  /* ============================================
     Design gallery filtering
     ============================================ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const tiles = document.querySelectorAll('.gallery-tile');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      tiles.forEach(tile => {
        const match = filter === 'all' || tile.dataset.category === filter;
        if (match) {
          tile.classList.remove('hide');
          tile.style.animation = 'none';
          requestAnimationFrame(() => {
            tile.style.animation = 'tileIn 0.5s ease forwards';
          });
        } else {
          tile.classList.add('hide');
        }
      });
    });
  });

  // Keyframe for tile fade-in, injected once
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes tileIn {
      from { opacity: 0; transform: translateY(14px) scale(0.97); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
  `;
  document.head.appendChild(styleSheet);

});