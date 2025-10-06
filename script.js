//  Slideshow Logic
let slides = document.querySelectorAll('.slide');
let current = 0;

setInterval(() => {
  slides[current].classList.remove('active');
  current = (current + 1) % slides.length;
  slides[current].classList.add('active');
}, 4000); // 4 seconds per slide

//  Scroll-triggered drop animation
window.addEventListener('scroll', () => {
  document.querySelectorAll('.drop-text').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
});
