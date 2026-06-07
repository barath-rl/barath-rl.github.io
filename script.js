// ========== NAVBAR SCROLL EFFECT ==========
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ========== MOBILE NAV TOGGLE ==========
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  navToggle.classList.toggle('active');
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    navToggle.classList.remove('active');
  });
});

// ========== SCROLL REVEAL ==========
function revealOnScroll() {
  const elements = document.querySelectorAll(
    '.section-title, .about-text, .highlight-item, .skill-card, .project-card, ' +
    '.timeline-item, .edu-card, .cert-item, .contact-card, .contact-subtitle, .cert-list h3'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Add staggered delay based on sibling index
        const siblings = entry.target.parentElement.children;
        let siblingIndex = 0;
        for (let i = 0; i < siblings.length; i++) {
          if (siblings[i] === entry.target) {
            siblingIndex = i;
            break;
          }
        }
        entry.target.style.transitionDelay = `${siblingIndex * 0.08}s`;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

revealOnScroll();

// ========== SMOOTH ACTIVE NAV ==========
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('href') === `#${current}`) {
      item.classList.add('active');
    }
  });
});

// ========== COUNTER ANIMATION ==========
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const text = target.textContent;
        
        // Only animate if it contains a number
        const match = text.match(/^([\d.]+)(.*)$/);
        if (match) {
          const end = parseFloat(match[1]);
          const suffix = match[2];
          const duration = 1500;
          const start = 0;
          const startTime = performance.now();
          
          function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = start + (end - start) * eased;
            
            if (Number.isInteger(end)) {
              target.textContent = Math.round(current) + suffix;
            } else {
              const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0;
              target.textContent = current.toFixed(decimals) + suffix;
            }
            
            if (progress < 1) {
              requestAnimationFrame(update);
            }
          }
          
          requestAnimationFrame(update);
        }
        
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
}

animateCounters();
