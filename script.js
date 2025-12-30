/**
 * Scroll Reveal Logic
 * Adds 'active' class to elements when they enter the viewport
 */
const handleReveal = () => {
  const reveals = document.querySelectorAll('.reveal');
  const triggerPoint = window.innerHeight * 0.85; // Trigger when element is 85% into view

  reveals.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < triggerPoint) {
      element.classList.add('active');
    }
  });
};

// Listen for scroll events
window.addEventListener('scroll', handleReveal);

// Initial check on page load
window.addEventListener('DOMContentLoaded', handleReveal);

// Subtle Navigation opacity change on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 50) {
    nav.style.padding = '1.2rem 10%';
    nav.style.background = 'rgba(10, 12, 16, 0.95)';
  } else {
    nav.style.padding = '2rem 10%';
    nav.style.background = 'rgba(10, 12, 16, 0.85)';
  }
});