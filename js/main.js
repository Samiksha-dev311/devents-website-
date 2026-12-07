(function () {
  'use strict';

  var data = window.DEVENTS_DATA;
  if (!data) return;

  document.documentElement.classList.add('js-ready');

  var reducedMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  /* ==================== 1. HEADER SCROLL & MOBILE DRAWER ==================== */
  var header = document.getElementById('site-header');
  var menuToggleBtn = document.getElementById('mobile-menu-toggle');
  var mobileDrawer = document.getElementById('mobile-drawer');
  var menuIconOpen = document.getElementById('menu-icon-open');
  var menuIconClose = document.getElementById('menu-icon-close');

  function updateHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 40) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  function setMobileDrawer(open) {
    if (!mobileDrawer || !menuToggleBtn) return;
    mobileDrawer.hidden = !open;
    menuToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggleBtn.setAttribute(
      'aria-label',
      open ? 'Close navigation menu' : 'Open navigation menu'
    );
    if (menuIconOpen && menuIconClose) {
      menuIconOpen.style.display = open ? 'none' : 'block';
      menuIconClose.style.display = open ? 'block' : 'none';
    }
  }

  if (menuToggleBtn && mobileDrawer) {
    menuToggleBtn.addEventListener('click', function () {
      setMobileDrawer(mobileDrawer.hidden);
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileDrawer(false);
      });
    });
  }

  /* ==================== 2. HERO PARALLAX ON SCROLL ==================== */
  var heroSection = document.getElementById('top');
  var heroBg = document.getElementById('hero-bg');
  var heroTop = document.getElementById('hero-top');
  var ticking = false;

  function applyHeroParallax() {
    ticking = false;
    updateHeaderScroll();

    if (
      !heroSection ||
      !heroBg ||
      !heroTop ||
      (reducedMotionQuery && reducedMotionQuery.matches)
    ) {
      return;
    }

    var rect = heroSection.getBoundingClientRect();
    var height = heroSection.offsetHeight || 1;
    var progress = Math.min(Math.max(-rect.top / height, 0), 1);

    var bgY = (progress * 16).toFixed(2);
    var bgScale = (1.02 + progress * 0.08).toFixed(4);
    var textOpacity = Math.max(0.25, 1 - progress).toFixed(3);

    heroBg.style.transform = 'translate3d(0, ' + bgY + '%, 0) scale(' + bgScale + ')';
    heroTop.style.opacity = textOpacity;
  }

  window.addEventListener(
    'scroll',
    function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(applyHeroParallax);
      }
    },
    { passive: true }
  );
  updateHeaderScroll();

  /* ==================== 3. SCROLL REVEAL OBSERVER ==================== */
  var revealNodes = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window && revealNodes.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  } else {
    revealNodes.forEach(function (node) {
      node.classList.add('is-visible');
    });
  }

  /* ==================== 4. PORTFOLIO FILTER & LIGHTBOX ==================== */
  var filterButtons = document.querySelectorAll('.filter-tab');
  var portfolioCards = document.querySelectorAll('.portfolio-card');
  var activeCategory = 'All';
  var visibleItems = data.portfolioItems.slice();
  var lightboxIndex = null;

  var lightboxEl = document.getElementById('portfolio-lightbox');
  var lightboxKicker = document.getElementById('lightbox-kicker');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxTitle = document.getElementById('lightbox-title');
  var lightboxSummary = document.getElementById('lightbox-summary');
  var lightboxWaBtn = document.getElementById('lightbox-wa-btn');
  var lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  var lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
  var lightboxNextBtn = document.getElementById('lightbox-next-btn');

  function applyPortfolioFilter(category) {
    activeCategory = category;
    visibleItems =
      category === 'All'
        ? data.portfolioItems.slice()
        : data.portfolioItems.filter(function (item) {
            return item.category === category;
          });

    filterButtons.forEach(function (btn) {
      var isSelected = btn.getAttribute('data-category') === category;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });

    portfolioCards.forEach(function (card) {
      var cardCat = card.getAttribute('data-category');
      var shouldShow = category === 'All' || cardCat === category;
      card.hidden = !shouldShow;

      if (card.classList.contains('portfolio-card--featured')) {
        card.classList.toggle('is-spanning', category === 'All');
      }
    });
  }

  function renderLightbox() {
    if (!lightboxEl || lightboxIndex === null || !visibleItems[lightboxIndex]) {
      if (lightboxEl) lightboxEl.hidden = true;
      return;
    }

    var item = visibleItems[lightboxIndex];
    if (lightboxKicker) {
      lightboxKicker.textContent =
        item.code + ' · ' + item.category + ' · ' + item.location;
    }
    if (lightboxImg) {
      lightboxImg.src = item.image;
      lightboxImg.alt = item.alt;
    }
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxSummary) lightboxSummary.textContent = item.summary;
    if (lightboxWaBtn) {
      lightboxWaBtn.href = data.buildWhatsAppLink(
        'Hello Devents, I saw "' +
          item.title +
          '" in your portfolio and would love to get a custom quote.'
      );
    }

    var showArrows = visibleItems.length > 1;
    if (lightboxPrevBtn) lightboxPrevBtn.hidden = !showArrows;
    if (lightboxNextBtn) lightboxNextBtn.hidden = !showArrows;

    lightboxEl.hidden = false;
  }

  function openLightboxById(itemId) {
    var idx = visibleItems.findIndex(function (item) {
      return item.id === itemId;
    });
    if (idx !== -1) {
      lightboxIndex = idx;
      renderLightbox();
    }
  }

  function closeLightbox() {
    lightboxIndex = null;
    if (lightboxEl) lightboxEl.hidden = true;
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-category') || 'All';
      closeLightbox();
      applyPortfolioFilter(cat);
    });
  });

  portfolioCards.forEach(function (card) {
    var trigger = card.querySelector('.portfolio-media-btn');
    if (trigger) {
      trigger.addEventListener('click', function () {
        var id = card.getAttribute('data-id');
        if (id) openLightboxById(id);
      });
    }
  });

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', closeLightbox);
  }

  if (lightboxEl) {
    lightboxEl.addEventListener('click', function (e) {
      if (e.target === lightboxEl) closeLightbox();
    });
  }

  if (lightboxPrevBtn) {
    lightboxPrevBtn.addEventListener('click', function () {
      if (lightboxIndex === null || !visibleItems.length) return;
      lightboxIndex =
        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length;
      renderLightbox();
    });
  }

  if (lightboxNextBtn) {
    lightboxNextBtn.addEventListener('click', function () {
      if (lightboxIndex === null || !visibleItems.length) return;
      lightboxIndex = (lightboxIndex + 1) % visibleItems.length;
      renderLightbox();
    });
  }

  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (mobileDrawer && !mobileDrawer.hidden) setMobileDrawer(false);
      if (lightboxIndex !== null) closeLightbox();
    }
    if (lightboxIndex !== null && visibleItems.length > 1) {
      if (e.key === 'ArrowRight') {
        lightboxIndex = (lightboxIndex + 1) % visibleItems.length;
        renderLightbox();
      } else if (e.key === 'ArrowLeft') {
        lightboxIndex =
          (lightboxIndex - 1 + visibleItems.length) % visibleItems.length;
        renderLightbox();
      }
    }
  });

  /* ==================== 5. SERVICES ACCORDION ==================== */
  var serviceRows = document.querySelectorAll('.service-row');

  function setExpandedService(targetNumber) {
    serviceRows.forEach(function (row) {
      var num = row.getAttribute('data-service-number');
      var trigger = row.querySelector('.service-trigger');
      var panel = row.querySelector('.service-panel');
      var iconPlus = row.querySelector('.icon-plus');
      var iconMinus = row.querySelector('.icon-minus');
      var isOpen = num === targetNumber;

      row.classList.toggle('is-open', isOpen);
      if (trigger) trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (panel) panel.hidden = !isOpen;
      if (iconPlus) iconPlus.style.display = isOpen ? 'none' : 'block';
      if (iconMinus) iconMinus.style.display = isOpen ? 'block' : 'none';
    });
  }

  serviceRows.forEach(function (row) {
    var trigger = row.querySelector('.service-trigger');
    if (trigger) {
      trigger.addEventListener('click', function () {
        var num = row.getAttribute('data-service-number');
        var isAlreadyOpen = row.classList.contains('is-open');
        setExpandedService(isAlreadyOpen ? '' : num);
      });
    }
  });

  /* ==================== 6. TESTIMONIALS SPOTLIGHT ==================== */
  var featuredTestimonialIdx = 0;
  var spotlightQuote = document.getElementById('spotlight-quote');
  var spotlightName = document.getElementById('spotlight-name');
  var spotlightEvent = document.getElementById('spotlight-event');
  var spotlightOutcome = document.getElementById('spotlight-outcome');
  var spotlightCounter = document.getElementById('spotlight-counter');
  var prevReviewBtn = document.getElementById('review-prev-btn');
  var nextReviewBtn = document.getElementById('review-next-btn');
  var storyCards = document.querySelectorAll('.story-card');

  function renderTestimonial(idx) {
    var list = data.testimonials;
    if (!list.length) return;
    featuredTestimonialIdx = (idx + list.length) % list.length;
    var item = list[featuredTestimonialIdx];

    if (spotlightQuote) spotlightQuote.textContent = '“' + item.quote + '”';
    if (spotlightName) spotlightName.textContent = item.name;
    if (spotlightEvent) {
      spotlightEvent.textContent = item.eventType + ' · ' + item.city;
    }
    if (spotlightOutcome) {
      spotlightOutcome.textContent = 'Outcome: ' + item.outcome;
    }
    if (spotlightCounter) {
      spotlightCounter.textContent =
        '0' + (featuredTestimonialIdx + 1) + ' / 0' + list.length;
    }

    storyCards.forEach(function (card, cardIdx) {
      card.classList.toggle('is-selected', cardIdx === featuredTestimonialIdx);
    });
  }

  if (prevReviewBtn) {
    prevReviewBtn.addEventListener('click', function () {
      renderTestimonial(featuredTestimonialIdx - 1);
    });
  }

  if (nextReviewBtn) {
    nextReviewBtn.addEventListener('click', function () {
      renderTestimonial(featuredTestimonialIdx + 1);
    });
  }

  storyCards.forEach(function (card) {
    card.addEventListener('click', function () {
      var idx = parseInt(card.getAttribute('data-index') || '0', 10);
      renderTestimonial(idx);
    });
  });

  /* ==================== 7. LOCATIONS SELECTOR ==================== */
  var cityButtons = document.querySelectorAll('.city-btn');
  var cityKickerText = document.getElementById('city-detail-kicker-text');
  var cityRole = document.getElementById('city-detail-role');
  var cityHighlights = document.getElementById('city-detail-highlights');
  var cityQuoteBtn = document.getElementById('city-quote-btn');
  var cityQuoteLabel = document.getElementById('city-quote-label');
  var selectedLocationCity = data.locationsServed[0].city;

  function selectLocation(cityName) {
    var hub =
      data.locationsServed.find(function (item) {
        return item.city === cityName;
      }) || data.locationsServed[0];

    selectedLocationCity = hub.city;

    cityButtons.forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-city') === hub.city);
    });

    if (cityKickerText) {
      cityKickerText.textContent = hub.city + ' · ' + hub.region;
    }
    if (cityRole) cityRole.textContent = hub.role;
    if (cityHighlights) cityHighlights.textContent = hub.highlights;
    if (cityQuoteLabel) {
      cityQuoteLabel.textContent = 'Quote in ' + hub.city;
    }
    if (cityQuoteBtn) {
      cityQuoteBtn.setAttribute('data-quote-city', hub.city);
    }
  }

  cityButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cityName = btn.getAttribute('data-city');
      if (cityName) selectLocation(cityName);
    });
  });

  /* ==================== 8. INQUIRY FORM, PREFILL & WHATSAPP SYNC ==================== */
  var quoteForm = document.getElementById('quote-form');
  var quoteSuccess = document.getElementById('quote-success');
  var quoteError = document.getElementById('quote-error');
  var inputName = document.getElementById('inquiry-name');
  var inputPhone = document.getElementById('inquiry-phone');
  var inputService = document.getElementById('inquiry-service');
  var inputCity = document.getElementById('inquiry-city');
  var inputDate = document.getElementById('inquiry-date');
  var inputGuests = document.getElementById('inquiry-guests');
  var inputNotes = document.getElementById('inquiry-notes');

  var directWaLink = document.getElementById('direct-wa-link');
  var successWaLink = document.getElementById('success-wa-link');
  var successTitle = document.getElementById('success-title');
  var successService = document.getElementById('success-service');
  var successCity = document.getElementById('success-city');
  var editInquiryBtn = document.getElementById('edit-inquiry-btn');
  var quoteSection = document.getElementById('quote');

  function buildFormWhatsAppUrl() {
    var lines = [
      'Hello Devents, I would like to get a custom quote:',
      '• Name: ' + ((inputName && inputName.value.trim()) || 'Not specified'),
      '• Phone: ' + ((inputPhone && inputPhone.value.trim()) || 'Not specified'),
      '• Event / Service: ' + (inputService ? inputService.value : 'Wedding Planning'),
      '• City: ' + (inputCity ? inputCity.value : 'Ramgarh Cantonment'),
      '• Preferred Date: ' + ((inputDate && inputDate.value) || 'Flexible'),
      '• Estimated Guests: ' + (inputGuests ? inputGuests.value : '250 – 500 Guests'),
      inputNotes && inputNotes.value.trim()
        ? '• Vision / Notes: ' + inputNotes.value.trim()
        : ''
    ].filter(Boolean);
    return data.buildWhatsAppLink(lines.join('\n'));
  }

  function syncWhatsAppLinks() {
    var url = buildFormWhatsAppUrl();
    if (directWaLink) directWaLink.href = url;
    if (successWaLink) successWaLink.href = url;
  }

  [inputName, inputPhone, inputService, inputCity, inputDate, inputGuests, inputNotes].forEach(
    function (field) {
      if (field) {
        field.addEventListener('input', syncWhatsAppLinks);
        field.addEventListener('change', syncWhatsAppLinks);
      }
    }
  );

  function showFormState(isSubmitted) {
    if (quoteForm) quoteForm.hidden = isSubmitted;
    if (quoteSuccess) quoteSuccess.hidden = !isSubmitted;
  }

  if (quoteForm) {
    quoteForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (quoteError) {
        quoteError.hidden = true;
        quoteError.textContent = '';
      }

      var trimmedName = inputName ? inputName.value.trim() : '';
      var digitsOnly = inputPhone ? inputPhone.value.replace(/\D/g, '') : '';

      if (trimmedName.length < 2) {
        if (quoteError) {
          quoteError.textContent =
            'Please enter your full name so our planners can address you properly.';
          quoteError.hidden = false;
        }
        return;
      }

      if (digitsOnly.length < 10) {
        if (quoteError) {
          quoteError.textContent =
            'Please enter a valid 10-digit mobile or WhatsApp number.';
          quoteError.hidden = false;
        }
        return;
      }

      syncWhatsAppLinks();
      if (successTitle) {
        successTitle.textContent =
          'Custom quote request prepared for ' + trimmedName + '.';
      }
      if (successService && inputService) {
        successService.textContent = inputService.value;
      }
      if (successCity && inputCity) {
        successCity.textContent = inputCity.value;
      }
      showFormState(true);
    });
  }

  if (editInquiryBtn) {
    editInquiryBtn.addEventListener('click', function () {
      showFormState(false);
    });
  }

  /* Prefill Quote Form from Service or City Buttons */
  document.querySelectorAll('[data-quote-service]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var svc = btn.getAttribute('data-quote-service');
      if (svc && inputService) {
        inputService.value = svc;
        showFormState(false);
        syncWhatsAppLinks();
      }
      if (quoteSection) {
        quoteSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  if (cityQuoteBtn) {
    cityQuoteBtn.addEventListener('click', function () {
      var c = cityQuoteBtn.getAttribute('data-quote-city') || selectedLocationCity;
      if (c && inputCity) {
        inputCity.value = c;
        showFormState(false);
        syncWhatsAppLinks();
      }
      if (quoteSection) {
        quoteSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  /* Dynamic Footer Year */
  var footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  /* Initialize default state */
  applyPortfolioFilter('All');
  setExpandedService('01');
  renderTestimonial(0);
  selectLocation(selectedLocationCity);
  syncWhatsAppLinks();
})();
