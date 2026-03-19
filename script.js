document.addEventListener('DOMContentLoaded', function () {

  // ===== BARRE DE PROGRESSION AU SCROLL =====
  var progressBar = document.getElementById('progress-bar');
  if (progressBar) {
    function updateProgress() {
      var scrollTop = window.scrollY;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = pct + '%';
    }
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // ===== BOUTON RETOUR EN HAUT =====
  var backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      backToTop.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== NAVBAR SCROLL =====
  var navbar = document.querySelector('.navbar');
  if (navbar) {
    function updateNavbar() {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();
  }

  // ===== SCROLL SPY : lien actif selon la section =====
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.navbar-menu a[href^="#"], .navbar-mobile a[href^="#"]');
  if (sections.length && navLinks.length) {
    function updateActiveNav() {
      var scrollPos = window.scrollY + 140;
      var found = false;
      sections.forEach(function (section) {
        if (found) return;
        var top = section.offsetTop;
        var bottom = top + section.offsetHeight;
        if (scrollPos >= top && scrollPos < bottom) {
          found = true;
          var id = section.id;
          navLinks.forEach(function (link) {
            var href = link.getAttribute('href');
            link.classList.toggle('active', href === '#' + id);
          });
        }
      });
    }
    window.addEventListener('scroll', updateActiveNav, { passive: true });
  }

  // ===== NAV DROPDOWN =====
  document.querySelectorAll('.nav-dropdown-toggle').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var dropdown = this.closest('.nav-dropdown');
      dropdown.classList.toggle('open');
    });
  });

  document.addEventListener('click', function () {
    document.querySelectorAll('.nav-dropdown.open').forEach(function (d) {
      d.classList.remove('open');
    });
  });

  // ===== MENU MOBILE =====
  var navbarToggle = document.querySelector('.navbar-toggle');
  var navbarMobile = document.querySelector('.navbar-mobile');

  if (navbarToggle && navbarMobile) {
    navbarToggle.addEventListener('click', function () {
      var isOpen = navbarMobile.classList.toggle('active');
      navbarToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navbarMobile.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navbarMobile.classList.remove('active');
        navbarToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ===== PRICING TOGGLE =====
  var toggleSwitch = document.querySelector('.toggle-switch');
  var toggleLabels = document.querySelectorAll('.toggle-label');
  var pricingCards = document.querySelectorAll('.pricing-card');

  if (toggleSwitch && toggleLabels.length && pricingCards.length) {
    var isYearly = false;

    function updatePricing() {
      var targetPeriod = isYearly ? 'yearly' : 'monthly';
      var hasYearlyCards = Array.from(pricingCards).some(function (c) {
        return c.getAttribute('data-period') === 'yearly';
      });
      pricingCards.forEach(function (card) {
        var period = card.getAttribute('data-period');
        var show = period === targetPeriod || (isYearly && !hasYearlyCards && period === 'monthly');
        card.classList.toggle('hidden', !show);
      });
      toggleLabels.forEach(function (label) {
        label.classList.toggle('active', label.getAttribute('data-period') === (isYearly ? 'yearly' : 'monthly'));
      });
      toggleSwitch.classList.toggle('active', isYearly);
    }

    toggleSwitch.addEventListener('click', function () {
      isYearly = !isYearly;
      updatePricing();
    });

    toggleLabels.forEach(function (label) {
      label.addEventListener('click', function () {
        isYearly = label.getAttribute('data-period') === 'yearly';
        updatePricing();
      });
    });
  }

  // ===== TÉMOIGNAGES : auto-rotation + fade + clavier =====
  var allTestimonials = document.querySelectorAll('.testimonial');
  // Filtrer pour ne garder que les vrais témoignages (pas les nav)
  var testimonials = Array.from(allTestimonials).filter(function (t) {
    return !t.classList.contains('testimonial-nav');
  });
  var prevBtn = document.querySelector('.testimonial-prev');
  var nextBtn = document.querySelector('.testimonial-next');

  if (testimonials.length && prevBtn && nextBtn) {
    var currentIndex = 0;
    var autoTimer = null;

    function showTestimonial(index) {
      testimonials[currentIndex].classList.remove('active');
      currentIndex = (index + testimonials.length) % testimonials.length;
      testimonials[currentIndex].classList.add('active');
    }

    function startAuto() {
      autoTimer = setInterval(function () {
        showTestimonial(currentIndex + 1);
      }, 5000);
    }

    function stopAuto() {
      clearInterval(autoTimer);
    }

    prevBtn.addEventListener('click', function () {
      stopAuto();
      showTestimonial(currentIndex - 1);
      startAuto();
    });

    nextBtn.addEventListener('click', function () {
      stopAuto();
      showTestimonial(currentIndex + 1);
      startAuto();
    });

    // Navigation clavier (flèches gauche/droite)
    document.addEventListener('keydown', function (e) {
      if (!document.querySelector('.testimonial-slider')) return;
      if (e.key === 'ArrowLeft') { stopAuto(); showTestimonial(currentIndex - 1); startAuto(); }
      if (e.key === 'ArrowRight') { stopAuto(); showTestimonial(currentIndex + 1); startAuto(); }
    });

    // Pause au survol
    var slider = document.querySelector('.testimonial-slider');
    if (slider) {
      slider.addEventListener('mouseenter', stopAuto);
      slider.addEventListener('mouseleave', startAuto);
    }

    startAuto();
  }

  // ===== ANIMATIONS AU SCROLL =====
  var animatedEls = document.querySelectorAll(
    '.animate-on-scroll, .animate-on-scroll-left, .animate-on-scroll-right, .animate-on-scroll-scale'
  );

  if (animatedEls.length && 'IntersectionObserver' in window) {
    // Stagger automatique sur les grilles de cards
    document.querySelectorAll('.services-cards, .foundations-grid, .pricing-grid-3').forEach(function (grid) {
      Array.from(grid.querySelectorAll('.animate-on-scroll')).forEach(function (child, i) {
        child.style.transitionDelay = (i * 0.08) + 's';
      });
    });

    var scrollObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          scrollObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    animatedEls.forEach(function (el) { scrollObserver.observe(el); });
  }

  // ===== ANIMATION COMPTEURS =====
  var counters = document.querySelectorAll('[data-count]');

  if (counters.length && 'IntersectionObserver' in window) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (el) { counterObserver.observe(el); });
  }

  function animateCounter(el) {
    // Respect prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    var duration = 1600;
    var start = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var elapsed = timestamp - start;
      var progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      var ease = 1 - Math.pow(1 - progress, 3);
      var current = Math.round(ease * target);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  // ===== FORMULAIRE NEWSLETTER =====
  document.querySelectorAll('.newsletter-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var btn = form.querySelector('button[type="submit"]');
      if (!input || !btn) return;
      var email = input.value.trim();
      if (!email) return;

      var originalText = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Envoi…';

      setTimeout(function () {
        btn.textContent = 'Merci !';
        input.value = '';
        input.placeholder = 'Inscription réussie ✓';
        setTimeout(function () {
          btn.textContent = originalText;
          btn.disabled = false;
          input.placeholder = 'Votre email';
        }, 3000);
      }, 600);
    });
  });

  // ===== SMOOTH SCROLL sur les ancres =====
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
