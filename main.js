// Init AOS (Animate On Scroll)
AOS.init({ once: true, duration: 800, offset: 120 });

// Typed.js for hero
const typed = new Typed('#typed', {
  strings: ['Network Security', 'Freelancer'],
  typeSpeed: 60,
  backSpeed: 40,
  backDelay: 1400,
  smartBackspace: true,
  loop: true
});

// ScrollSpy
new bootstrap.ScrollSpy(document.body, { target: '#navbar', offset: 100 });

// Back to top
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) backToTop.classList.add('show'); else backToTop.classList.remove('show');
});
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Project filter
const filterButtons = document.querySelectorAll('[data-filter]');
const projectItems = document.querySelectorAll('.project-item');
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    projectItems.forEach(it => {
      const show = f === '*' || it.dataset.category === f;
      it.classList.toggle('d-none', !show);
    });
  });
});

// Animated skill bars when visible
const skillEls = document.querySelectorAll('.skill-progress');
const skillObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const bar = e.target.querySelector('.progress-bar');
      const val = parseInt(e.target.dataset.skill || '0', 10);
      bar.style.width = val + '%';
      bar.textContent = val + '%';
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
skillEls.forEach(s => skillObserver.observe(s));

// Contact form demo: save to localStorage and show animation
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = { name: document.getElementById('name').value, email: document.getElementById('email').value, message: document.getElementById('message').value };
  localStorage.setItem('contactDemo', JSON.stringify(data));
  formSuccess.classList.remove('d-none');
  contactForm.reset();
  setTimeout(() => formSuccess.classList.add('d-none'), 2500);
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();