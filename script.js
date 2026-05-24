// ===== KRONEX — script.js =====

// NAVBAR scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// HAMBURGER menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// COUNTER animation
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, 16);
}

// Intersection Observer for counters & animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // counters
      entry.target.querySelectorAll?.('.stat-num[data-target]').forEach(animateCounter);
      // fade-up elements
      if (entry.target.classList.contains('animate-fade-up')) {
        entry.target.style.animationPlayState = 'running';
      }
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.hero-stats, .animate-fade-up').forEach(el => observer.observe(el));

// Pause animations until in view
document.querySelectorAll('.animate-fade-up').forEach(el => {
  el.style.animationPlayState = 'paused';
});

// SERVICE CARDS hover glow follow mouse
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const glow = card.querySelector('.service-card-glow');
    if (glow) {
      glow.style.left = `${x - 75}px`;
      glow.style.top  = `${y - 75}px`;
    }
  });
});

// CONTACT FORM validation & submit
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    // name
    const name = document.getElementById('name');
    const nameError = document.getElementById('nameError');
    if (!name.value.trim()) {
      name.classList.add('error');
      nameError.classList.add('visible');
      valid = false;
    } else {
      name.classList.remove('error');
      nameError.classList.remove('visible');
    }

    // email
    const email = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email.value.trim())) {
      email.classList.add('error');
      emailError.classList.add('visible');
      valid = false;
    } else {
      email.classList.remove('error');
      emailError.classList.remove('visible');
    }

    // message
    const message = document.getElementById('message');
    const messageError = document.getElementById('messageError');
    if (!message.value.trim()) {
      message.classList.add('error');
      messageError.classList.add('visible');
      valid = false;
    } else {
      message.classList.remove('error');
      messageError.classList.remove('visible');
    }

    if (valid) {
      contactForm.style.display = 'none';
      formSuccess.classList.add('visible');
    }
  });

  // Live clear errors
  ['name','email','message'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', function() {
      this.classList.remove('error');
      document.getElementById(id + 'Error')?.classList.remove('visible');
    });
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
