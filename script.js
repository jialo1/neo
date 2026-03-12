document.addEventListener('DOMContentLoaded', function() {
  // Navbar background on scroll (quand on sort de la hero)
  var navbar = document.querySelector('.navbar');
  if (navbar) {
    function updateNavbar() {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
    window.addEventListener('scroll', updateNavbar);
    updateNavbar();
  }

  // Nav dropdown toggle
  document.querySelectorAll('.nav-dropdown-toggle').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      var dropdown = this.closest('.nav-dropdown');
      dropdown.classList.toggle('open');
    });
  });

  document.addEventListener('click', function() {
    document.querySelectorAll('.nav-dropdown.open').forEach(function(d) {
      d.classList.remove('open');
    });
  });

  // Mobile menu toggle
  const navbarToggle = document.querySelector('.navbar-toggle');
  const navbarMobile = document.querySelector('.navbar-mobile');

  if (navbarToggle && navbarMobile) {
    navbarToggle.addEventListener('click', function() {
      navbarMobile.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    navbarMobile.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        navbarMobile.classList.remove('active');
      });
    });
  }

  // Pricing toggle (Monthly / Yearly)
  const toggleSwitch = document.querySelector('.toggle-switch');
  const toggleLabels = document.querySelectorAll('.toggle-label');
  const pricingCards = document.querySelectorAll('.pricing-card');

  if (toggleSwitch && toggleLabels.length && pricingCards.length) {
    let isYearly = false;

    function updatePricing() {
      var targetPeriod = isYearly ? 'yearly' : 'monthly';
      var hasYearlyCards = Array.from(pricingCards).some(function(c) { return c.getAttribute('data-period') === 'yearly'; });
      pricingCards.forEach(function(card) {
        const period = card.getAttribute('data-period');
        var show = period === targetPeriod || (isYearly && !hasYearlyCards && period === 'monthly');
        card.classList.toggle('hidden', !show);
      });

      toggleLabels.forEach(function(label) {
        const period = label.getAttribute('data-period');
        label.classList.toggle('active', period === (isYearly ? 'yearly' : 'monthly'));
      });

      toggleSwitch.classList.toggle('active', isYearly);
    }

    toggleSwitch.addEventListener('click', function() {
      isYearly = !isYearly;
      updatePricing();
    });

    toggleLabels.forEach(function(label) {
      label.addEventListener('click', function() {
        isYearly = label.getAttribute('data-period') === 'yearly';
        updatePricing();
      });
    });
  }

  // Testimonial carousel
  const testimonials = document.querySelectorAll('.testimonial');
  const prevBtn = document.querySelector('.testimonial-prev');
  const nextBtn = document.querySelector('.testimonial-next');

  if (testimonials.length && prevBtn && nextBtn) {
    let currentIndex = 0;

    function showTestimonial(index) {
      currentIndex = (index + testimonials.length) % testimonials.length;
      testimonials.forEach(function(t, i) {
        t.classList.toggle('active', i === currentIndex);
      });
    }

    prevBtn.addEventListener('click', function() {
      showTestimonial(currentIndex - 1);
    });

    nextBtn.addEventListener('click', function() {
      showTestimonial(currentIndex + 1);
    });
  }

  // Scroll-triggered animations (Intersection Observer)
  var animatedElements = document.querySelectorAll('.animate-on-scroll, .animate-on-scroll-left, .animate-on-scroll-right, .animate-on-scroll-scale');
  if (animatedElements.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });
    animatedElements.forEach(function(el) {
      observer.observe(el);
    });
  }

  // Newsletter form (éviter rechargement, message de confirmation)
  document.querySelectorAll('.newsletter-form').forEach(function(form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      var btn = form.querySelector('button[type="submit"]');
      if (!input || !btn) return;
      var email = input.value.trim();
      if (!email) return;
      btn.disabled = true;
      btn.textContent = 'Inscription...';
      // Simuler envoi (remplacer par appel API si besoin)
      setTimeout(function() {
        btn.textContent = 'Merci !';
        input.value = '';
        input.placeholder = 'Inscription réussie ✓';
        btn.disabled = false;
        setTimeout(function() {
          btn.textContent = "S'inscrire";
          input.placeholder = 'Votre email';
        }, 3000);
      }, 500);
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
