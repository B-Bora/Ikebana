/* ============================================================
   IKEBANA — main.js
   Handles: Navbar scroll, scroll reveal, mobile menu, product filter
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // NAVBAR SCROLL BEHAVIOUR
  // ============================================================
  const navbar = document.getElementById('navbar');
  const isProductsPage = document.querySelector('.products-hero');

  function handleNavScroll() {
    if (isProductsPage) {
      navbar.classList.add('nav-scrolled');
      return;
    }
    if (window.scrollY > 60) {
      navbar.classList.add('nav-scrolled');
      navbar.classList.remove('hero-transparent');
    } else {
      navbar.classList.remove('nav-scrolled');
      navbar.classList.add('hero-transparent');
    }
  }

  if (!isProductsPage) {
    navbar.classList.add('hero-transparent');
  } else {
    navbar.classList.add('nav-scrolled');
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // ============================================================
  // MOBILE MENU TOGGLE
  // ============================================================
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
    // Close menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // ============================================================
  // SCROLL REVEAL (IntersectionObserver)
  // ============================================================
  const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // animate once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => revealObserver.observe(el));

  // ============================================================
  // PRODUCT FILTER (products.html)
  // ============================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        productCards.forEach((card, index) => {
          const category = card.getAttribute('data-category');
          const shouldShow = filter === 'all' || category === filter;

          if (shouldShow) {
            card.classList.remove('hidden-card');
            // Staggered reveal for filtered cards
            card.style.animation = 'none';
            card.style.opacity = '0';
            setTimeout(() => {
              card.style.animation = '';
              card.style.animationDelay = `${index * 0.05}s`;
              card.classList.add('visible');
              card.style.opacity = '';
            }, 10);
          } else {
            card.classList.add('hidden-card');
          }
        });
      });
    });
  }

  // ============================================================
  // SMOOTH SCROLL for anchor links
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ============================================================
  // HERO PARALLAX (subtle)
  // ============================================================
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      heroBg.style.transform = `translateY(${scrolled * 0.25}px)`;
    }, { passive: true });
  }

  // ============================================================
  // ACTIVE NAV LINK HIGHLIGHT (index.html)
  // ============================================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .nav-link-dark');

  if (sections.length > 0) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href && href.includes(`#${id}`)) {
              link.style.color = 'var(--green-brand)';
            }
          });
        }
      });
    }, { threshold: 0.5 });

    sections.forEach(section => sectionObserver.observe(section));
  }

  // ============================================================
  // MARQUEE pause on hover
  // ============================================================
  const marqueeContent = document.querySelector('.marquee-content');
  const marqueeTrack = document.querySelector('.marquee-track');

  if (marqueeContent && marqueeTrack) {
    marqueeTrack.addEventListener('mouseenter', () => {
      marqueeContent.style.animationPlayState = 'paused';
    });
    marqueeTrack.addEventListener('mouseleave', () => {
      marqueeContent.style.animationPlayState = 'running';
    });
  }

});