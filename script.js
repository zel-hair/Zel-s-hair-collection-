
/* =========================================================
   ZEL'S HAIR COLLECTION — HOMEPAGE SCRIPT
   Homepage navigation, search, reveals, carousels,
   vibe selector and newsletter.
========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  /* =====================================================
     MOBILE NAVIGATION
  ===================================================== */

  const menuButton = document.querySelector('.menu-button');
  const mainNav = document.getElementById('mainNav');

  if (menuButton && mainNav) {
    menuButton.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');

      menuButton.classList.toggle('is-open', isOpen);
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        menuButton.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', event => {
      if (
        !mainNav.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        mainNav.classList.remove('is-open');
        menuButton.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* =====================================================
     HOMEPAGE SEARCH
     Searches website sections and product collections.
  ===================================================== */

  const searchToggle = document.getElementById('homeSearchToggle');
  const searchPanel = document.getElementById('homeSearchPanel');
  const searchForm = document.getElementById('homeSearchForm');
  const searchInput = document.getElementById('homeSearchInput');
  const searchFeedback = document.getElementById('homeSearchFeedback');

  if (searchToggle && searchPanel) {
    searchToggle.addEventListener('click', () => {
      const isHidden =
        searchPanel.hidden ||
        getComputedStyle(searchPanel).display === 'none';

      searchPanel.hidden = !isHidden;
      searchToggle.setAttribute('aria-expanded', String(isHidden));

      if (isHidden && searchInput) {
        searchInput.focus();
      }
    });
  }

  function normalizeSearch(value) {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, ' ');
  }

  function routeSearch(query) {
    const value = normalizeSearch(query);

    if (!value) {
      if (searchFeedback) {
        searchFeedback.textContent = 'Please enter something to search.';
      }
      return;
    }

    const routes = [
      {
        keywords: [
          'delivery',
          'deliveries',
          'shipping',
          'delivery information',
          'delivery charges'
        ],
        url: 'contact-delivery.html'
      },
      {
        keywords: [
          'appointment',
          'appointments',
          'booking',
          'book appointment',
          'styling appointment',
          'installation'
        ],
        url: 'appointments.html'
      },
      {
        keywords: [
          'wholesale',
          'bulk',
          'bulk order',
          'salon',
          'vendor',
          'vendors'
        ],
        url: 'wholesale.html'
      },
      {
        keywords: [
          'gallery',
          'photos',
          'videos',
          'looks',
          'inspiration'
        ],
        url: 'gallery.html'
      },
      {
        keywords: [
          'help',
          'support',
          'faq',
          'faqs',
          'question',
          'questions',
          'contact'
        ],
        url: 'help.html'
      },
      {
        keywords: [
          'review',
          'reviews',
          'customer reviews',
          'testimonials'
        ],
        url: 'index.html#reviews'
      }
    ];

    for (const route of routes) {
      const match = route.keywords.some(keyword =>
        value === keyword ||
        value.includes(keyword)
      );

      if (match) {
        window.location.href = route.url;
        return;
      }
    }

    // Product and collection searches go to the shop.
    window.location.href =
      `shop.html?search=${encodeURIComponent(query.trim())}`;
  }

  if (searchForm) {
    searchForm.addEventListener('submit', event => {
      event.preventDefault();

      if (!searchInput) return;

      routeSearch(searchInput.value);
    });
  }

  if (searchInput && searchFeedback) {
    searchInput.addEventListener('input', () => {
      searchFeedback.textContent = searchInput.value.trim()
        ? 'Press Enter to search pages and products.'
        : '';
    });
  }

  /* =====================================================
     SCROLL REVEALS
  ===================================================== */

  const revealElements = document.querySelectorAll(
    '.reveal, .reveal-up, .reveal-left, .reveal-right'
  );

  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px'
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add('is-visible');
    });
  }

  /* =====================================================
     VIBE SELECTOR
  ===================================================== */

  const vibeCards = document.querySelectorAll(
    '.vibe-card, [data-vibe]'
  );

  vibeCards.forEach(card => {
    card.addEventListener('click', () => {
      const vibe = card.dataset.vibe ||
        card.textContent.trim();

      if (vibe) {
        window.location.href =
          `shop.html?search=${encodeURIComponent(vibe)}`;
      }
    });
  });

  /* =====================================================
     WHOLESALE CAROUSEL — KEYBOARD SUPPORT
  ===================================================== */

  const wholesaleTrack = document.querySelector('.wholesale-track');

  if (wholesaleTrack) {
    wholesaleTrack.setAttribute('tabindex', '0');

    wholesaleTrack.addEventListener('keydown', event => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
        return;
      }

      event.preventDefault();

      wholesaleTrack.scrollBy({
        left: event.key === 'ArrowRight' ? 300 : -300,
        behavior: reducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* =====================================================
     REVIEWS CAROUSEL
  ===================================================== */

  const reviewsTrack = document.querySelector('.reviews-track');
  const reviewPrev = document.querySelector(
    '.reviews-prev, [data-reviews-prev]'
  );
  const reviewNext = document.querySelector(
    '.reviews-next, [data-reviews-next]'
  );

  if (reviewsTrack) {
    const scrollReviews = direction => {
      const card = reviewsTrack.querySelector(
        '.review-card, .review-slide'
      );

      const amount = card
        ? card.getBoundingClientRect().width + 20
        : 300;

      reviewsTrack.scrollBy({
        left: direction * amount,
        behavior: reducedMotion ? 'auto' : 'smooth'
      });
    };

    if (reviewPrev) {
      reviewPrev.addEventListener('click', () => {
        scrollReviews(-1);
      });
    }

    if (reviewNext) {
      reviewNext.addEventListener('click', () => {
        scrollReviews(1);
      });
    }
  }

  /* =====================================================
     NEWSLETTER FEEDBACK
  ===================================================== */

  const newsletterForm = document.querySelector(
    '.newsletter-form, #newsletterForm'
  );

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', event => {
      event.preventDefault();

      const emailInput = newsletterForm.querySelector(
        'input[type="email"]'
      );

      const feedback = newsletterForm.querySelector(
        '.newsletter-feedback, [data-newsletter-feedback]'
      );

      if (!emailInput || !emailInput.value.trim()) {
        if (feedback) {
          feedback.textContent = 'Please enter your email address.';
        }
        return;
      }

      if (feedback) {
        feedback.textContent =
          'Thank you for your interest in Zel’s Hair Collection!';
      }

      newsletterForm.reset();
    });
  }

});
