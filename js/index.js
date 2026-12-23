/* index.js — landing page */
document.addEventListener('DOMContentLoaded', () => {

  /* Laptop 3D tilt on mouse move */
  const scene  = document.getElementById('laptop-scene');
  const laptop = document.getElementById('laptop-3d');
  if (scene && laptop && window.innerWidth > 1100) {
    scene.addEventListener('mousemove', e => {
      const r  = scene.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width  - .5) * 2;
      const dy = ((e.clientY - r.top)  / r.height - .5) * 2;
      laptop.style.transform = `rotateX(${8 - dy * 7}deg) rotateY(${-18 + dx * 12}deg)`;
    });
    scene.addEventListener('mouseleave', () => {
      laptop.style.transform = 'rotateX(8deg) rotateY(-18deg)';
    });
  }

  /* Scroll reveal */
  const els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    els.forEach(el => io.observe(el));
  } else {
    els.forEach(el => el.classList.add('visible'));
  }
});
