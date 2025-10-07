// RedEdge Digital Marketing - Interactivity & Animations

// ===== Mobile Menu =====
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open');
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

// ===== Scroll Reveal Animation =====
const revealEls = document.querySelectorAll('[data-reveal]');
const revealOnScroll = () => {
  revealEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('revealed');
    }
  });
};
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ===== Testimonials Carousel =====
const testimonials = document.querySelectorAll('.testimonial-card');
let currentTestimonial = 0;
let testimonialInterval;
function showTestimonial(idx) {
  testimonials.forEach((card, i) => {
    card.classList.toggle('active', i === idx);
  });
}
function nextTestimonial() {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  showTestimonial(currentTestimonial);
}
function startCarousel() {
  testimonialInterval = setInterval(nextTestimonial, 5000);
}
function stopCarousel() {
  clearInterval(testimonialInterval);
}
testimonials.forEach(card => {
  card.addEventListener('mouseenter', stopCarousel);
  card.addEventListener('mouseleave', startCarousel);
});
showTestimonial(currentTestimonial);
startCarousel();

// ===== Contact Form Validation =====
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();
    const status = contactForm.querySelector('.form-status');
    if (!name || !email || !message) {
      status.textContent = 'Please fill in all fields.';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      status.textContent = 'Please enter a valid email address.';
      return;
    }
    status.textContent = 'Message sent! We will get back to you soon.';
    contactForm.reset();
    setTimeout(() => { status.textContent = ''; }, 4000);
  });
}

// ===== Portfolio Keyboard Accessibility =====
document.querySelectorAll('.portfolio-item').forEach(item => {
  item.setAttribute('tabindex', '0');
  item.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      item.querySelector('.portfolio-overlay').style.opacity = 1;
      setTimeout(() => {
        item.querySelector('.portfolio-overlay').style.opacity = 0;
      }, 2000);
    }
  });
});