// Kyro Kyro, WEB FINAL, Silly Cats Central JS, 2025-12-07

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('main-nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Theme switcher (simple extra interactivity)
const themeButton = document.getElementById('theme-toggle');

if (themeButton) {
  themeButton.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-theme');
    themeButton.setAttribute('aria-pressed', String(isDark));
  });
}

// Gallery filter (extra credit interactivity)
const galleryFilter = document.getElementById('gallery-filter');
const galleryItems = document.querySelectorAll('.gallery-item');

if (galleryFilter && galleryItems.length) {
  galleryFilter.addEventListener('change', () => {
    const value = galleryFilter.value;
    galleryItems.forEach((item) => {
      if (value === 'all' || item.classList.contains(value)) {
        item.style.display = '';
      } else {
        item.style.display = 'none';
      }
    });
  });
}

// Contact form validation
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    const successMessage = document.getElementById('form-success');

    let valid = true;

    // Name
    if (!nameInput.value.trim()) {
      valid = false;
      nameError.textContent = 'Please enter your name.';
    } else {
      nameError.textContent = '';
    }

    // Email
    const emailVal = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailVal) {
      valid = false;
      emailError.textContent = 'Please enter your email address.';
    } else if (!emailPattern.test(emailVal)) {
      valid = false;
      emailError.textContent = 'Please enter a valid email address.';
    } else {
      emailError.textContent = '';
    }

    // Message
    const messageVal = messageInput.value.trim();
    if (messageVal.length < 20) {
      valid = false;
      messageError.textContent = 'Your message should be at least 20 characters.';
    } else {
      messageError.textContent = '';
    }

    if (valid) {
      successMessage.textContent = 'Thank you! Your message has been recorded for this class project.';
      contactForm.reset();
    } else {
      successMessage.textContent = '';
    }
  });
}
