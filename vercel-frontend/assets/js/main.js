/**
 * Main Client Application Logic
 * Mobile nav, exit intent, tab switchers, FAQ filtering, scroll UX
 */

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. Mobile Menu Toggles ────────────────────────────────────────────────
  const mobileBtn   = document.getElementById('mobile-menu-btn');
  const mobileBtnSm = document.getElementById('mobile-menu-btn-sm');
  const drawer      = document.getElementById('mobile-nav-drawer');

  function openMobileMenu() {
    if (!drawer) return;
    drawer.classList.remove('hidden');
  }
  function closeMobileMenu() {
    if (!drawer) return;
    drawer.classList.add('hidden');
  }
  function toggleMobileMenu() {
    if (!drawer) return;
    drawer.classList.contains('hidden') ? openMobileMenu() : closeMobileMenu();
  }

  if (mobileBtn)   mobileBtn.addEventListener('click',   toggleMobileMenu);
  if (mobileBtnSm) mobileBtnSm.addEventListener('click', toggleMobileMenu);

  // Close drawer when clicking outside
  document.addEventListener('click', (e) => {
    if (!drawer || drawer.classList.contains('hidden')) return;
    const header = document.querySelector('header');
    if (header && !header.contains(e.target)) closeMobileMenu();
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });

  // ── 2. Sticky Header Shadow on Scroll ────────────────────────────────────
  const stickyHeader = document.querySelector('header');
  if (stickyHeader) {
    const updateHeader = () => {
      window.scrollY > 10
        ? stickyHeader.classList.add('scrolled')
        : stickyHeader.classList.remove('scrolled');
    };
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
  }

  // ── 3. Scroll-to-Top Button ───────────────────────────────────────────────
  const scrollBtn = document.createElement('button');
  scrollBtn.id = 'scroll-top-btn';
  scrollBtn.setAttribute('aria-label', 'Scroll to top');
  scrollBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>';
  document.body.appendChild(scrollBtn);

  window.addEventListener('scroll', () => {
    window.scrollY > 400
      ? scrollBtn.classList.add('show')
      : scrollBtn.classList.remove('show');
  }, { passive: true });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── 4. Intersection Observer: Reveal Animations ───────────────────────────
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback: show all immediately
    revealEls.forEach(el => el.classList.add('visible'));
  }

  // ── 5. Exit Intent / Delayed Consultation Modal ───────────────────────────
  const exitModal  = document.getElementById('exit-intent-modal');
  const exitClose  = document.getElementById('exit-modal-close');
  const exitDismiss = document.getElementById('exit-modal-dismiss');
  const modalCard  = document.getElementById('exit-modal-card');

  function showExitModal() {
    if (sessionStorage.getItem('jaspan_exit_modal_shown')) return;
    if (!exitModal) return;
    exitModal.classList.remove('hidden');
    exitModal.classList.add('flex');
    sessionStorage.setItem('jaspan_exit_modal_shown', 'true');
    if (modalCard) {
      setTimeout(() => {
        modalCard.classList.remove('scale-95');
        modalCard.classList.add('scale-100');
      }, 50);
    }
  }

  function hideExitModal() {
    if (!exitModal) return;
    if (modalCard) {
      modalCard.classList.remove('scale-100');
      modalCard.classList.add('scale-95');
    }
    setTimeout(() => {
      exitModal.classList.add('hidden');
      exitModal.classList.remove('flex');
    }, 150);
  }

  if (exitClose)   exitClose.addEventListener('click', hideExitModal);
  if (exitDismiss) exitDismiss.addEventListener('click', hideExitModal);

  // ESC closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideExitModal();
  });

  document.addEventListener('mouseleave', (e) => {
    if (e.clientY <= 10) showExitModal();
  });

  setTimeout(() => showExitModal(), 12000);

  // ── 6. Condition Explorer Tabs ────────────────────────────────────────────
  const conditionTabs   = document.querySelectorAll('.condition-tab-btn');
  const conditionPanels = document.querySelectorAll('.condition-content-panel');

  if (conditionTabs.length > 0) {
    conditionTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetId = tab.getAttribute('data-target');
        conditionTabs.forEach(t => {
          t.classList.remove('bg-brand-900', 'text-white', 'border-brand-900');
          t.classList.add('bg-white', 'text-slate-700', 'border-slate-200');
        });
        tab.classList.remove('bg-white', 'text-slate-700', 'border-slate-200');
        tab.classList.add('bg-brand-900', 'text-white', 'border-brand-900');
        conditionPanels.forEach(panel => {
          panel.id === targetId
            ? panel.classList.remove('hidden')
            : panel.classList.add('hidden');
        });
        if (window.lucide) lucide.createIcons();
      });
    });
  }

  // ── 7. Testimonial Filter Tabs ────────────────────────────────────────────
  const testTabs  = document.querySelectorAll('.test-filter-btn');
  const testCards = document.querySelectorAll('.testimonial-card');

  if (testTabs.length > 0) {
    testTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const category = tab.getAttribute('data-category');
        testTabs.forEach(t => {
          t.classList.remove('bg-clinical-teal', 'text-white');
          t.classList.add('bg-slate-100', 'text-slate-700');
        });
        tab.classList.remove('bg-slate-100', 'text-slate-700');
        tab.classList.add('bg-clinical-teal', 'text-white');
        testCards.forEach(card => {
          const show = category === 'all' || card.getAttribute('data-category') === category;
          card.style.display = show ? 'block' : 'none';
        });
      });
    });
  }

  // ── 8. FAQ Live Search & Accordion ───────────────────────────────────────
  const faqSearchInput = document.getElementById('faq-search-input');
  const faqItems       = document.querySelectorAll('.faq-item');

  if (faqSearchInput && faqItems.length > 0) {
    faqSearchInput.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase().trim();
      faqItems.forEach(item => {
        const q = item.querySelector('.faq-question')?.textContent.toLowerCase() || '';
        const a = item.querySelector('.faq-answer')?.textContent.toLowerCase() || '';
        item.style.display = (!term || q.includes(term) || a.includes(term)) ? 'block' : 'none';
      });
    });
  }

  // ── 9. Smooth anchor scrolling ────────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const headerH = stickyHeader ? stickyHeader.offsetHeight : 80;
          const top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

  // ── 10. Active nav link highlight on scroll ───────────────────────────────
  const sections   = document.querySelectorAll('section[id]');
  const navLinks   = document.querySelectorAll('nav a[href]');

  if (sections.length > 0 && navLinks.length > 0) {
    const onScroll = () => {
      let current = '';
      sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
      });
      navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.includes('#' + current) && current) {
          link.classList.add('text-teal-700');
        } else {
          link.classList.remove('text-teal-700');
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

});


