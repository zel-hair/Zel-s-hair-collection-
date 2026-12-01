
/* =========================================================
   ZEL'S HAIR COLLECTION — COMPLETE HOMEPAGE SCRIPT
   Navigation, search, reveals, reviews, wholesale,
   vibe selector and newsletter.
========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const scrollBehavior = reducedMotion ? 'auto' : 'smooth';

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
     HOMEPAGE SEARCH — OPEN, CLOSE AND ROUTE
  ===================================================== */

  const searchToggle = document.getElementById('homeSearchToggle');
  const searchPanel = document.getElementById('homeSearchPanel');
  const searchForm = document.getElementById('homeSearchForm');
  const searchInput = document.getElementById('homeSearchInput');
  const searchFeedback = document.getElementById('homeSearchFeedback');

  function closeHomeSearch() {
    if (!searchPanel) return;

    searchPanel.hidden = true;

    if (searchToggle) {
      searchToggle.setAttribute('aria-expanded', 'false');
    }
  }

  if (searchPanel) {
    let closeButton = searchPanel.querySelector('.home-search-close');

    if (!closeButton) {
      closeButton = document.createElement('button');
      closeButton.type = 'button';
      closeButton.className = 'home-search-close';
      closeButton.textContent = 'Close ×';
      closeButton.setAttribute('aria-label', 'Close search');

      searchPanel.prepend(closeButton);
    }

    closeButton.addEventListener('click', closeHomeSearch);
  }

  if (searchToggle && searchPanel) {
    searchToggle.addEventListener('click', () => {
      const willOpen = searchPanel.hidden;

      searchPanel.hidden = !willOpen;
      searchToggle.setAttribute('aria-expanded', String(willOpen));

      if (willOpen && searchInput) {
        searchInput.focus();
      }
    });
  }

  document.addEventListener('keydown', event => {
    if (
      event.key === 'Escape' &&
      searchPanel &&
      !searchPanel.hidden
    ) {
      closeHomeSearch();
    }
  });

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
        keywords: ['delivery', 'deliveries', 'shipping'],
        url: 'contact-delivery.html'
      },
      {
        keywords: [
          'appointment',
          'appointments',
          'booking',
          'book appointment',
          'styling',
          'installation'
        ],
        url: 'appointments.html'
      },
      {
        keywords: ['wholesale', 'bulk', 'salon', 'vendor', 'vendors'],
        url: 'wholesale.html'
      },
      {
        keywords: ['gallery', 'photos', 'videos', 'inspiration'],
        url: 'gallery.html'
      },
      {
        keywords: ['help', 'support', 'faq', 'faqs', 'question', 'contact'],
        url: 'help.html'
      },
      {
        keywords: ['review', 'reviews', 'testimonials'],
        url: 'index.html#reviews'
      }
    ];

    for (const route of routes) {
      if (route.keywords.some(keyword => value.includes(keyword))) {
        window.location.href = route.url;
        return;
      }
    }

    window.location.href =
      `shop.html?search=${encodeURIComponent(query.trim())}`;
  }

  if (searchForm) {
    searchForm.addEventListener('submit', event => {
      event.preventDefault();

      if (searchInput) {
        routeSearch(searchInput.value);
      }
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
     SCROLL REVEALS — RESTORED
  ===================================================== */

  const revealElements = document.querySelectorAll(
    '.scroll-reveal, .reveal, .reveal-up, .reveal-left, .reveal-right'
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
        threshold: 0.10,
        rootMargin: '0px 0px -40px 0px'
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

  // WHAT'S YOUR VIBE — PERSONALIZED MESSAGES
const vibeOptions = document.querySelectorAll('.vibe-option');
const vibeMessage = document.getElementById('vibeMessage');

const vibeMessages = {
  waves: "Hi, Waves Girly! Zel's got you covered with beautiful waves for your next look.",
  pixie: "Hi, Pixie Cut Babe! We've got something for your taste.",
  straight: "Hi, Straight Doll! Sleek looks are always a statement. Zel's got you covered!",
  curly: "Hi, Curly Hair Lady! Let's get those curls talking.",
  afro: "Hi, Afro Queen! Zel's got you covered with beautiful hair options to complement your taste."
};

vibeOptions.forEach(option => {
  option.addEventListener('click', () => {
    const selectedVibe = option.dataset.vibe;
    const message = vibeMessages[selectedVibe];

    if (!message || !vibeMessage) return;

    vibeOptions.forEach(button => {
      button.classList.remove('active', 'is-active');
      button.setAttribute('aria-pressed', 'false');
    });

    option.classList.add('active');
    option.setAttribute('aria-pressed', 'true');

    vibeMessage.innerHTML = `
      <p>${message}</p>
      <a href="shop.html">Click on SHOP to explore hair!</a>
    `;
  });
});

  /* =====================================================
     WHOLESALE CAROUSEL — KEYBOARD SUPPORT
  ===================================================== */

  const wholesaleCarousel = document.querySelector('.wholesale-carousel');
  const wholesaleTrack = document.querySelector('.wholesale-track');

  if (wholesaleCarousel && wholesaleTrack) {
    wholesaleCarousel.addEventListener('keydown', event => {
      if (
        event.key !== 'ArrowRight' &&
        event.key !== 'ArrowLeft'
      ) return;

      event.preventDefault();

      wholesaleTrack.scrollBy({
        left: event.key === 'ArrowRight' ? 300 : -300,
        behavior: scrollBehavior
      });
    });
  }

  /* =====================================================
     REVIEWS CAROUSEL — CORRECT HTML SELECTORS
  ===================================================== */

  const reviewsViewport = document.querySelector('.reviews-viewport');
  const reviewsTrack = document.querySelector('.reviews-track');
  const previousReview = document.getElementById('prevReview');
  const nextReview = document.getElementById('nextReview');

  if (reviewsViewport && reviewsTrack) {

    function moveReview(direction) {
      const reviewCard = reviewsTrack.querySelector('.review-card');

      if (!reviewCard) return;

      const cardWidth = reviewCard.getBoundingClientRect().width;
      const trackStyle = getComputedStyle(reviewsTrack);

      const gap =
        parseFloat(trackStyle.columnGap) ||
        parseFloat(trackStyle.gap) ||
        20;

      reviewsViewport.scrollBy({
        left: direction * (cardWidth + gap),
        behavior: scrollBehavior
      });
    }

    if (previousReview) {
      previousReview.addEventListener('click', () => {
        moveReview(-1);
      });
    }

    if (nextReview) {
      nextReview.addEventListener('click', () => {
        moveReview(1);
      });
    }
  }

  /* =====================================================
     NEWSLETTER FEEDBACK
  ===================================================== */

  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterFeedback = document.getElementById('newsletterFeedback');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', event => {
      event.preventDefault();

      const emailInput = document.getElementById('newsletterEmail');

      if (!emailInput || !emailInput.value.trim()) {
        if (newsletterFeedback) {
          newsletterFeedback.textContent =
            'Please enter your email address.';
        }
        return;
      }

      if (newsletterFeedback) {
        newsletterFeedback.textContent =
          'Thank you for your interest in Zel’s Hair Collection!';
      }

      newsletterForm.reset();
    });
  }

});
