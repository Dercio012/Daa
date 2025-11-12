// AOS Init
AOS.init({
  duration: 1000,
  once: true
});

// Navbar Scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// GSAP Animations
gsap.from(".navbar-brand", { y: -50, opacity: 0, duration: 1 });
gsap.from(".nav-link", { y: -30, opacity: 0, stagger: 0.1, delay: 0.5 });

// Tilt Effect on Profile
VanillaTilt.init(document.querySelector(".profile-container"), {
  max: 15,
  speed: 400,
  glare: true,
  "max-glare": 0.5,
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});