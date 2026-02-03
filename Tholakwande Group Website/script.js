// Tholakwande Group Website - Production JavaScript
// =================================================

document.addEventListener('DOMContentLoaded', () => {
  // Initialize animations
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      offset: 100,
      disable: 'mobile' // Disable on mobile for performance
    });
  }

  // Auto-update copyright year
  const yearElements = document.querySelectorAll('#currentYear');
  const currentYear = new Date().getFullYear();
  yearElements.forEach(el => el.textContent = currentYear);

  // Mobile Menu Toggle
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', !isExpanded);
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
      
      // Prevent body scroll when menu is open
      document.body.style.overflow = !isExpanded ? 'hidden' : '';
    });
    
    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a:not(.search-toggle)').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-container') && navLinks.classList.contains('active')) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  // Back to Top Button - Only shows near footer section
  const backToTopBtn = document.getElementById('backToTopBtn');
  const footer = document.querySelector('.footer');
  
  if (backToTopBtn && footer) {
    const handleScroll = () => {
      const footerPosition = footer.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      // Show button only when footer is visible on screen
      if (footerPosition < windowHeight) {
        backToTopBtn.classList.add('visible');
        backToTopBtn.style.display = 'flex';
      } else {
        backToTopBtn.classList.remove('visible');
        backToTopBtn.style.display = 'none';
      }
    };
    
    // Initial check
    handleScroll();
    
    // Use passive event listener for better performance
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    backToTopBtn.addEventListener('click', () => {
      // Add clicked class for ripple effect
      backToTopBtn.classList.add('clicked');
      setTimeout(() => backToTopBtn.classList.remove('clicked'), 600);
      
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      
      // Focus on skip link for accessibility
      setTimeout(() => {
        const skipLink = document.querySelector('.skip-link');
        if (skipLink) skipLink.focus();
      }, 500);
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          
          // Set focus on target for accessibility
          target.setAttribute('tabindex', '-1');
          target.focus();
        }
      }
    });
  });

  // Search Functionality
  const searchToggle = document.getElementById('searchToggle');
  const searchOverlay = document.getElementById('searchOverlay');
  const closeSearch = document.getElementById('closeSearch');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  // Search data structure
  const searchData = [
    {
      title: 'Home',
      url: 'index.html',
      keywords: 'home mechanical engineering services level 1 b-bbee discover grow'
    },
    {
      title: 'About Us',
      url: 'about.html',
      keywords: 'about vision mission values integrity accountability quality reliability sustainability'
    },
    {
      title: 'Services - Mechanical Engineering',
      url: 'service.html#mechanical',
      keywords: 'mechanical engineering equipment design system optimization maintenance'
    },
    {
      title: 'Services - Technical Support',
      url: 'service.html#technical',
      keywords: 'technical support 24/7 remote diagnostics emergency response'
    },
    {
      title: 'Services - Precision Manufacturing',
      url: 'service.html#manufacturing',
      keywords: 'precision manufacturing cnc machining quality assurance fabrication'
    },
    {
      title: 'Services - Electrical',
      url: 'service.html#electrical',
      keywords: 'electrical reticulation transformers coc certification power plants'
    },
    {
      title: 'Services - Construction',
      url: 'service.html#construction',
      keywords: 'construction engineering pump stations civil earthworks piping boiler'
    },
    {
      title: 'Contact Us',
      url: 'contact.html',
      keywords: 'contact phone email address steeledale johannesburg get in touch'
    },
    {
      title: 'Privacy Policy',
      url: 'privacy.html',
      keywords: 'privacy policy popia personal information data protection'
    },
    {
      title: 'Terms and Conditions',
      url: 'terms.html',
      keywords: 'terms conditions user agreement refund policy consumer protection'
    }
  ];

  if (searchToggle && searchOverlay) {
    searchToggle.addEventListener('click', () => {
      searchOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      setTimeout(() => searchInput.focus(), 300);
    });
  }

  if (closeSearch && searchOverlay) {
    const closeSearchOverlay = () => {
      searchOverlay.classList.remove('active');
      document.body.style.overflow = '';
      searchInput.value = '';
      searchResults.innerHTML = '';
    };
    
    closeSearch.addEventListener('click', closeSearchOverlay);
    
    searchOverlay.addEventListener('click', (e) => {
      if (e.target === searchOverlay) {
        closeSearchOverlay();
      }
    });
    
    // Escape key to close search
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
        closeSearchOverlay();
      }
    });
  }

  // Search functionality
  if (searchInput) {
    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        performSearch(e.target.value);
      }, 300);
    });

    // Search on form submit
    const searchForm = searchInput.closest('form');
    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        performSearch(searchInput.value);
      });
    }
  }

  function performSearch(query) {
    if (!query || query.trim().length < 2) {
      searchResults.innerHTML = '<p class="search-hint">Type at least 2 characters to search...</p>';
      return;
    }

    const searchTerm = query.toLowerCase().trim();
    const results = searchData.filter(item => 
      item.title.toLowerCase().includes(searchTerm) || 
      item.keywords.toLowerCase().includes(searchTerm)
    );

    if (results.length === 0) {
      searchResults.innerHTML = `
        <div class="no-results">
          <i class="fas fa-search" aria-hidden="true"></i>
          <p>No results found for "${query}"</p>
          <p class="search-suggestion">Try searching for: services, contact, about, or engineering</p>
        </div>
      `;
      return;
    }

    const resultsHTML = results.map(result => `
      <a href="${result.url}" class="search-result-item">
        <i class="fas fa-file-alt" aria-hidden="true"></i>
        <div>
          <h3>${highlightText(result.title, searchTerm)}</h3>
          <p class="search-url">${result.url}</p>
        </div>
      </a>
    `).join('');

    searchResults.innerHTML = `
      <div class="search-results-header">
        <p>Found ${results.length} result${results.length !== 1 ? 's' : ''}</p>
      </div>
      ${resultsHTML}
    `;
  }

  function highlightText(text, searchTerm) {
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  }

  // Hide scroll indicator on mobile
  const scrollIndicator = document.querySelector('.modern-scroll');
  if (scrollIndicator && window.innerWidth <= 768) {
    scrollIndicator.style.display = 'none';
  }

  // Add active state to current page in navigation
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const linkHref = link.getAttribute('href');
    if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // Lazy loading for images (if not using native lazy loading)
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            observer.unobserve(img);
          }
        }
      });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }

  // Trap focus within modal (search overlay)
  const searchModal = document.getElementById('searchOverlay');
  if (searchModal) {
    searchModal.addEventListener('keydown', function(e) {
      if (e.key === 'Tab') {
        const focusableElements = searchModal.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstFocusable) {
            lastFocusable.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastFocusable) {
            firstFocusable.focus();
            e.preventDefault();
          }
        }
      }
    });
  }

  // Performance: Debounce scroll events
  let scrollTimeout;
  let ticking = false;
  
  const handleScrollPerformance = () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        // Any scroll-based animations or effects here
        ticking = false;
      });
      ticking = true;
    }
  };
  
  window.addEventListener('scroll', handleScrollPerformance, { passive: true });

  // Console message for developers
  console.log('%cTholakwande Group Website', 'color: #D32F2F; font-size: 20px; font-weight: bold;');
  console.log('%cDeveloped with accessibility and performance in mind', 'color: #424242; font-size: 12px;');

  // Announce page load to screen readers
  const liveRegion = document.createElement('div');
  liveRegion.setAttribute('role', 'status');
  liveRegion.setAttribute('aria-live', 'polite');
  liveRegion.className = 'sr-only';
  liveRegion.textContent = 'Page loaded successfully';
  document.body.appendChild(liveRegion);
  
  setTimeout(() => {
    liveRegion.textContent = '';
  }, 1000);
});

// Initialize AOS
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100
    });
    
// Initialize AOS
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100
    });
    
    // Update current year
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Smooth animations on scroll
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);
    
    // Form submission feedback
    const form = document.getElementById('contactForm');
    const submitBtn = form.querySelector('.btn-primary');
    
    if (form && submitBtn) {
      form.addEventListener('submit', function(e) {
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i><span>Sending...</span>';
        submitBtn.disabled = true;
      });
    }