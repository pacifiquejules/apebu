const loader = document.getElementById('page-loader');
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
const navLinkItems = Array.from(document.querySelectorAll('.nav-link'));
const sections = Array.from(document.querySelectorAll('main section[id]'));

window.addEventListener('load', () => {
  setTimeout(() => loader.classList.add('hidden'), 850);
});

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 24);
  setActiveLink();
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinkItems.forEach((link) => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

function setActiveLink() {
  const midpoint = window.scrollY + window.innerHeight * 0.35;

  let currentSectionId = sections[0]?.id;
  sections.forEach((section) => {
    if (midpoint >= section.offsetTop) currentSectionId = section.id;
  });

  navLinkItems.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${currentSectionId}`;
    link.classList.toggle('active', isActive);
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('reveal-visible');
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach((node) => {
  observer.observe(node);
});

const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const counter = entry.target;
      const target = Number(counter.dataset.target || 0);
      const duration = 1100;
      const startTime = performance.now();

      const animate = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        counter.textContent = Math.floor(progress * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(animate);
      };

      requestAnimationFrame(animate);
      obs.unobserve(counter);
    });
  },
  { threshold: 0.45 }
);

counters.forEach((counter) => counterObserver.observe(counter));

const form = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');

document.getElementById('year').textContent = new Date().getFullYear();

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    feedback.style.color = '#ff9f9f';
    feedback.textContent = 'Please complete all required fields before submitting.';
    form.reportValidity();
    return;
  }

  feedback.style.color = '#8bf5b2';
  feedback.textContent = 'Thank you. Your protection request has been received.';
  form.reset();
});

setActiveLink();
