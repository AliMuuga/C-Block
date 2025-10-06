// ===== Slideshow Logic =====
window.addEventListener('load', () => {
  let slides = document.querySelectorAll('.slide');
  let current = 0;

  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 4000);
});

// ===== Scroll-triggered drop animation =====
window.addEventListener('scroll', () => {
  document.querySelectorAll('.drop-text').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
});

// ===== Fade-in hero text on load =====
window.addEventListener('load', () => {
  const heroText = document.querySelector('.hero-text');
  heroText.style.opacity = 0;
  heroText.style.transform = 'translateY(30px)';

  setTimeout(() => {
    heroText.style.transition = 'all 1s ease';
    heroText.style.opacity = 1;
    heroText.style.transform = 'translateY(0)';
  }, 300);
});

// ===== Shopping Cart Toggle =====
const cartIcon = document.querySelector('.cart-icon');
const cartSection = document.getElementById('cartSection');
const closeCartBtn = document.getElementById('closeCart');

if (cartIcon && cartSection && closeCartBtn) {
  cartIcon.addEventListener('click', (e) => {
    e.preventDefault();
    cartSection.classList.add('active');
  });

  closeCartBtn.addEventListener('click', () => {
    cartSection.classList.remove('active');
  });
}
