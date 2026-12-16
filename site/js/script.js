/**
 * ══════════════════════════════════════════════════════════════════════
 * ISLAM ASHRAF — VIDEO EDITOR & MOTION GRAPHICS
 * Production JavaScript & Motion Interactions
 * ══════════════════════════════════════════════════════════════════════
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const rootElement = document.documentElement;
  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  rootElement.classList.add('js-enabled');
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  function revealVisibleElements() {
    const thresholdY = window.innerHeight + 120;
    revealElements.forEach((el) => {
      if (el.classList.contains('is-revealed')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= thresholdY) {
        el.classList.add('is-revealed');
      }
    });
  }

  if (prefersReducedMotion) {
    revealElements.forEach((el) => el.classList.add('is-revealed'));
  } else {
    revealVisibleElements();

    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          root: null,
          threshold: 0.01,
          rootMargin: '80px 0px 80px 0px',
        }
      );

      revealElements.forEach((el) => {
        if (!el.classList.contains('is-revealed')) {
          revealObserver.observe(el);
        }
      });
    } else {
      revealElements.forEach((el) => el.classList.add('is-revealed'));
    }

    window.addEventListener('scroll', revealVisibleElements, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(revealVisibleElements, 80));
    window.addEventListener('load', () => {
      revealVisibleElements();
      if (window.location.hash) {
        setTimeout(revealVisibleElements, 150);
        setTimeout(revealVisibleElements, 650);
      }
    });
  }

  /* ────────────────────────────────────────────────────────────────────
     1. THEME MANAGEMENT (DARK / LIGHT MODE)
     ──────────────────────────────────────────────────────────────────── */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const STORAGE_KEY = 'islam_ashraf_portfolio_theme';

  function getPreferredTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEY);
    if (savedTheme === 'dark') return 'dark';
    return 'warm';
  }

  function applyTheme(theme) {
    rootElement.setAttribute('data-theme', theme);
    if (themeToggleBtn) {
      const isDark = theme === 'dark';
      const label = isDark ? 'Switch to warm light mode' : 'Switch to dark mode';
      themeToggleBtn.setAttribute('aria-label', label);
      themeToggleBtn.setAttribute('title', label);
    }
  }

  function toggleTheme() {
    const currentTheme = rootElement.getAttribute('data-theme') || 'warm';
    const newTheme = currentTheme === 'dark' ? 'warm' : 'dark';
    applyTheme(newTheme);
    localStorage.setItem(STORAGE_KEY, newTheme);
  }

  applyTheme(getPreferredTheme());

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      applyTheme(e.matches ? 'dark' : 'warm');
    }
  });


  /* ────────────────────────────────────────────────────────────────────
     2. TOP SCROLL PROGRESS INDICATOR
     ──────────────────────────────────────────────────────────────────── */
  const scrollProgressBar = document.getElementById('scroll-progress');

  function updateScrollProgress() {
    if (!scrollProgressBar) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgressBar.style.width = `${Math.min(Math.max(progress, 0), 100)}%`;
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();


  /* ────────────────────────────────────────────────────────────────────
     3. STICKY HEADER & NAVBAR SCROLL REFINEMENT
     ──────────────────────────────────────────────────────────────────── */
  const siteHeader = document.getElementById('site-header');

  function handleHeaderScroll() {
    if (!siteHeader) return;
    if (window.scrollY > 30) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();


  /* ────────────────────────────────────────────────────────────────────
     4. MOBILE NAVIGATION MENU
     ──────────────────────────────────────────────────────────────────── */
  const menuToggleBtn = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const navBackdrop = document.getElementById('mobile-nav-backdrop');
  const navLinks = document.querySelectorAll('.nav-link');

  function openMobileMenu() {
    if (!mainNav || !menuToggleBtn) return;
    mainNav.classList.add('is-open');
    if (navBackdrop) navBackdrop.classList.add('is-active');
    menuToggleBtn.setAttribute('aria-expanded', 'true');
    menuToggleBtn.setAttribute('aria-label', 'Close navigation menu');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    if (!mainNav || !menuToggleBtn) return;
    mainNav.classList.remove('is-open');
    if (navBackdrop) navBackdrop.classList.remove('is-active');
    menuToggleBtn.setAttribute('aria-expanded', 'false');
    menuToggleBtn.setAttribute('aria-label', 'Open navigation menu');
    document.body.style.overflow = '';
  }

  if (menuToggleBtn) {
    menuToggleBtn.addEventListener('click', () => {
      const isExpanded = menuToggleBtn.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (navBackdrop) {
    navBackdrop.addEventListener('click', closeMobileMenu);
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mainNav && mainNav.classList.contains('is-open')) {
      closeMobileMenu();
    }
  });


  /* ────────────────────────────────────────────────────────────────────
     5. ACTIVE NAVIGATION LINK STATE ON SCROLL
     ──────────────────────────────────────────────────────────────────── */
  const targetSections = [
    document.getElementById('work'),
    document.getElementById('about'),
    document.getElementById('skills'),
    document.getElementById('contact'),
  ].filter(Boolean);

  function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 160;
    const windowBottom = window.scrollY + window.innerHeight;
    const docBottom = document.documentElement.scrollHeight - 60;

    let currentSectionId = '';

    // If near page bottom, activate contact
    if (windowBottom >= docBottom) {
      currentSectionId = 'contact';
    } else {
      targetSections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          currentSectionId = section.getAttribute('id');
        }
      });
    }

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (currentSectionId && link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
  updateActiveNavLink();


  /* ────────────────────────────────────────────────────────────────────
     7. SMART LIVE VIDEO PLAYBACK & EXCLUSIVE CARD AUDIO
     ──────────────────────────────────────────────────────────────────── */
  const liveVideos = document.querySelectorAll('.live-video-el');
  const videoCards = document.querySelectorAll('.live-video-card');
  let modalIsOpen = false;

  function ensureVideoSource(video) {
    if (!video || video.getAttribute('src')) return;
    const rawSrc = video.getAttribute('data-src');
    if (rawSrc) {
      video.setAttribute('src', encodeURI(rawSrc));
    }
  }

  function muteAllInlineVideos(exceptVideo = null) {
    liveVideos.forEach((vid) => {
      if (vid !== exceptVideo) {
        vid.muted = true;
        const card = vid.closest('.live-video-card');
        if (card) {
          card.classList.remove('is-unmuted');
          const btn = card.querySelector('.card-audio-btn');
          if (btn) btn.setAttribute('aria-label', 'Unmute video');
        }
      }
    });
  }

  function safePlayVideo(video) {
    if (!video || modalIsOpen) return;
    ensureVideoSource(video);
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay may require interaction if unmuted
      });
    }
  }

  if ('IntersectionObserver' in window) {
    const preloadObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            ensureVideoSource(entry.target);
            preloadObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '100px 0px' }
    );

    const playbackObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          const hiddenAncestor = video.closest('.style-showcase.is-hidden');
          if (entry.isIntersecting && !hiddenAncestor && !modalIsOpen) {
            if (!prefersReducedMotion) {
              safePlayVideo(video);
            } else {
              ensureVideoSource(video);
            }
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.2 }
    );

    liveVideos.forEach((video) => {
      preloadObserver.observe(video);
      playbackObserver.observe(video);
    });
  } else {
    liveVideos.forEach((video) => {
      ensureVideoSource(video);
      if (!prefersReducedMotion) safePlayVideo(video);
    });
  }

  // Hover fallback (especially helpful if prefers-reduced-motion is enabled)
  videoCards.forEach((card) => {
    const vid = card.querySelector('.live-video-el');
    if (!vid) return;
    card.addEventListener('mouseenter', () => safePlayVideo(vid));
  });


  /* ────────────────────────────────────────────────────────────────────
     8. CATEGORY FILTER BAR, HERO JUMP CARDS & REEL NAVIGATION
     ──────────────────────────────────────────────────────────────────── */
  const filterButtons = document.querySelectorAll('.style-filter-btn');
  const styleShowcases = document.querySelectorAll('.style-showcase');
  const heroJumpCards = document.querySelectorAll('.hero-peek-card[data-jump-style]');
  const reelNavButtons = document.querySelectorAll('.reel-nav-btn');

  function applyStyleFilter(filterKey) {
    filterButtons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-filter') === filterKey;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    styleShowcases.forEach((section) => {
      const group = section.getAttribute('data-style-group');
      const shouldShow = filterKey === 'all' || group === filterKey;
      section.classList.toggle('is-hidden', !shouldShow);

      if (shouldShow) {
        section.classList.add('is-revealed');
        section.querySelectorAll('.live-video-el').forEach((vid) => {
          ensureVideoSource(vid);
          if (!prefersReducedMotion) safePlayVideo(vid);
        });
      } else {
        section.querySelectorAll('.live-video-el').forEach((vid) => vid.pause());
      }
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filterKey = btn.getAttribute('data-filter') || 'all';
      applyStyleFilter(filterKey);
    });
  });

  heroJumpCards.forEach((link) => {
    link.addEventListener('click', () => {
      applyStyleFilter('all');
    });
  });

  reelNavButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-reel-target');
      const track = targetId ? document.getElementById(targetId) : null;
      if (!track) return;
      const direction = btn.classList.contains('reel-prev') ? -1 : 1;
      track.scrollBy({
        left: direction * 280,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  });


  /* ────────────────────────────────────────────────────────────────────
     9. BACK TO TOP BUTTON
     ──────────────────────────────────────────────────────────────────── */
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }


  /* ────────────────────────────────────────────────────────────────────
     10. NATIVE VIDEO LIGHTBOX & PROJECT DETAILS MODAL
     ──────────────────────────────────────────────────────────────────── */
  const videoModal = document.getElementById('video-modal');
  const modalCloseBtn = document.getElementById('video-modal-close');
  const modalBackdrop = document.getElementById('video-modal-backdrop');
  const modalVideo = document.getElementById('modal-video-element');
  const modalTitle = document.getElementById('video-modal-title');
  const modalCat = document.getElementById('video-modal-cat');
  const modalDuration = document.getElementById('video-modal-duration');
  const modalRole = document.getElementById('video-modal-role');
  const modalDesc = document.getElementById('video-modal-desc');
  const modalInquireBtn = document.getElementById('modal-inquire-btn');

  function openVideoModal({ videoSrc, title, category, duration, role, description }) {
    if (!videoModal || !modalVideo) return;

    modalIsOpen = true;
    muteAllInlineVideos();
    liveVideos.forEach((vid) => vid.pause());

    if (modalTitle) modalTitle.textContent = title || 'Selected Project';
    if (modalCat) modalCat.textContent = category || 'Video Editing';
    if (modalDuration) modalDuration.textContent = duration ? `${duration} · 9:16 Vertical` : '9:16 Vertical';
    if (modalRole) modalRole.textContent = role || 'Video Editing & Post-Production';
    if (modalDesc) modalDesc.textContent = description || '';

    modalVideo.src = encodeURI(videoSrc || '');
    modalVideo.currentTime = 0;

    videoModal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';

    const playPromise = modalVideo.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        console.log('Video ready for user playback:', err);
      });
    }

    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeVideoModal() {
    if (!videoModal || !modalVideo) return;

    modalIsOpen = false;
    modalVideo.pause();
    modalVideo.removeAttribute('src');
    modalVideo.load();
    videoModal.setAttribute('hidden', '');
    document.body.style.overflow = '';

    // Resume visible inline previews
    if (!prefersReducedMotion) {
      liveVideos.forEach((vid) => {
        const rect = vid.getBoundingClientRect();
        const hiddenAncestor = vid.closest('.style-showcase.is-hidden');
        if (!hiddenAncestor && rect.bottom > 0 && rect.top < window.innerHeight) {
          safePlayVideo(vid);
        }
      });
    }
  }

  videoCards.forEach((card) => {
    const videoSrc = card.getAttribute('data-video');
    const title = card.getAttribute('data-title');
    const cat = card.getAttribute('data-cat');
    const duration = card.getAttribute('data-duration');
    const role = card.getAttribute('data-role');
    const desc = card.getAttribute('data-desc');

    const inlineVideo = card.querySelector('.live-video-el');
    const audioBtn = card.querySelector('.card-audio-btn');
    const stage = card.querySelector('.video-stage');
    const expandBtn = card.querySelector('.card-expand-btn');
    const detailsBtn = card.querySelector('.card-details-link');

    if (audioBtn && inlineVideo) {
      audioBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        ensureVideoSource(inlineVideo);
        const willUnmute = inlineVideo.muted;
        if (willUnmute) {
          muteAllInlineVideos(inlineVideo);
          inlineVideo.muted = false;
          card.classList.add('is-unmuted');
          audioBtn.setAttribute('aria-label', 'Mute video');
          safePlayVideo(inlineVideo);
        } else {
          inlineVideo.muted = true;
          card.classList.remove('is-unmuted');
          audioBtn.setAttribute('aria-label', 'Unmute video');
        }
      });
    }

    const triggerDetails = (e) => {
      e.preventDefault();
      openVideoModal({ videoSrc, title, category: cat, duration, role, description: desc });
    };

    if (stage) {
      stage.addEventListener('click', (e) => {
        if (e.target.closest('.card-audio-btn')) return;
        triggerDetails(e);
      });
    }

    if (expandBtn) {
      expandBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        triggerDetails(e);
      });
    }

    if (detailsBtn) {
      detailsBtn.addEventListener('click', triggerDetails);
    }
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeVideoModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeVideoModal);
  if (modalInquireBtn) modalInquireBtn.addEventListener('click', closeVideoModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && videoModal && !videoModal.hasAttribute('hidden')) {
      closeVideoModal();
    }
  });


  /* ── DYNAMIC COPYRIGHT YEAR ── */
  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

});
