(function () {
  'use strict';

  /* 1. Sticky Navbar Scroll Shadow */
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* 2. Mobile Navigation Toggle */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 3. Scroll Reveal Animations */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-delay');
            if (delay) {
              entry.target.style.transitionDelay = `${delay}ms`;
            }
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* 4. Live Clinic Hours Indicator (IST - Asia/Kolkata) */
  function getClinicStatusIST() {
    const now = new Date();
    const istParts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(now);

    const partMap = {};
    istParts.forEach((p) => {
      partMap[p.type] = p.value;
    });

    const day = partMap.weekday; // Sun, Mon, Tue, Wed, Thu, Fri, Sat
    const hour = parseInt(partMap.hour, 10);
    const minute = parseInt(partMap.minute, 10);
    const mins = hour * 60 + minute;

    if (day === 'Sun') {
      return { open: false, label: 'Closed Today · Opens Mon 10 AM' };
    }

    const openMins = 10 * 60; // 10:00 AM
    const closeMins = 18 * 60; // 6:00 PM (Mon-Sat)

    if (mins >= openMins && mins < closeMins) {
      return { open: true, label: 'Open Now · Closes 6 PM' };
    }

    if (mins < openMins) {
      return { open: false, label: 'Closed Now · Opens 10 AM Today' };
    }

    if (day === 'Sat') {
      return { open: false, label: 'Closed Now · Opens Mon 10 AM' };
    }

    return { open: false, label: 'Closed Now · Opens 10 AM Tomorrow' };
  }

  function updateStatusBadges() {
    const status = getClinicStatusIST();
    const badges = [
      document.getElementById('liveStatusHero'),
      document.getElementById('liveStatusTimings')
    ];

    badges.forEach((badge) => {
      if (!badge) return;
      badge.classList.remove('is-open', 'is-closed');
      badge.classList.add(status.open ? 'is-open' : 'is-closed');
      const textEl = badge.querySelector('.status-text');
      if (textEl) textEl.textContent = status.label;
    });
  }

  updateStatusBadges();
  setInterval(updateStatusBadges, 60000);

  /* 5. Dynamic Footer Year */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();

  /* 6. Lazy-hydrate Google Maps Iframe for Fast Initial Page Load */
  const mapIframe = document.getElementById('clinicMapIframe');
  if (mapIframe && mapIframe.dataset.src) {
    const loadMap = () => {
      if (!mapIframe.src) {
        mapIframe.src = mapIframe.dataset.src;
      }
    };

    if ('IntersectionObserver' in window) {
      const mapObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              loadMap();
              mapObserver.disconnect();
            }
          });
        },
        { rootMargin: '600px 0px' }
      );
      mapObserver.observe(mapIframe);
    } else {
      loadMap();
    }
  }

  /* 7. Ensure deep-link hashes (#contact, #book, #free-camps, #faq) land accurately */
  if (window.location.hash) {
    window.addEventListener('load', () => {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView({ behavior: 'auto', block: 'start' }));
      }
    });
  }

  /* 8. Services Dropdown Toggle for Mobile / Click */
  document.querySelectorAll('.nav-dropdown__trigger').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const parent = trigger.closest('.nav-dropdown');
      if (!parent) return;
      const isOpen = parent.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });
  });
