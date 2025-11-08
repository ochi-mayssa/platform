// Home page animations and interactions
document.addEventListener('DOMContentLoaded', function() {
  // Animate elements when they come into view
  const fadeElements = document.querySelectorAll('.fade-in');
  
  // Initial check for elements in viewport
  checkFadeElements();
  
  // Check elements on scroll
  window.addEventListener('scroll', checkFadeElements);
  
  function checkFadeElements() {
    fadeElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 150;
      
      if (elementTop < window.innerHeight - elementVisible) {
        element.classList.add('active');
      }
    });
  }
  
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 70, // Adjust for header height
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Counter animation for statistics
  const counterElements = document.querySelectorAll('.counter');
  let counted = false;
  
  window.addEventListener('scroll', function() {
    if (counted) return;
    
    const statsSection = document.querySelector('.stats');
    if (!statsSection) return;
    
    const statsSectionTop = statsSection.getBoundingClientRect().top;
    
    if (statsSectionTop < window.innerHeight - 100) {
      counterElements.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        
        let current = 0;
        const counterInterval = setInterval(() => {
          current += step;
          if (current >= target) {
            counter.textContent = target.toLocaleString();
            clearInterval(counterInterval);
          } else {
            counter.textContent = Math.floor(current).toLocaleString();
          }
        }, 16);
      });
      
      counted = true;
    }
  });
  
  // Mobile menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function() {
      this.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.classList.toggle('menu-open');
    });
  }
});