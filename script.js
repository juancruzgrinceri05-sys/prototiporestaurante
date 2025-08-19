// ===== Carrusel =====
(() => {
  const track = document.querySelector('.carousel-images');
  const slides = Array.from(document.querySelectorAll('.carousel-images img'));
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');

  let index = 0;
  const DURATION = 5000; // auto avance
  let autoTimer = null;

  function render() {
    track.style.transform = `translateX(-${index * 100}%)`;
  }

  function goTo(i) {
    const n = slides.length;
    index = ((i % n) + n) % n; // corrige negativos
    render();
  }

  function next() { goTo(index + 1); }
  function prev() { goTo(index - 1); }

  function startAuto() { stopAuto(); autoTimer = setInterval(next, DURATION); }
  function stopAuto() { if (autoTimer) clearInterval(autoTimer); autoTimer = null; }

  // Eventos
  nextBtn.addEventListener('click', () => { next(); startAuto(); });
  prevBtn.addEventListener('click', () => { prev(); startAuto(); });

  const carousel = document.querySelector('.carousel');
  carousel.addEventListener('mouseenter', stopAuto);
  carousel.addEventListener('mouseleave', startAuto);

  render();
  startAuto();
})();

// ===== Menú hamburguesa móvil =====
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
menuToggle.addEventListener('click', () => { navLinks.classList.toggle('show'); });

// ===== FAQ acordeón simple =====
document.querySelectorAll('.faq-question').forEach(q => {
  q.addEventListener('click', () => {
    const answer = q.nextElementSibling;
    answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
  });

  // Carrusel catálogo con bucle infinito
(() => {
  const track = document.querySelector('.catalogo-track');
  const productos = Array.from(track.children);
  const prevBtn = document.querySelector('.catalogo-btn.prev');
  const nextBtn = document.querySelector('.catalogo-btn.next');

  const visible = 1; // mostramos 1 producto a la vez porque solo hay 2
  let index = 0;

  function update() {
    const width = productos[0].getBoundingClientRect().width;
    track.style.transform = `translateX(-${index * width}px)`;
  }

  prevBtn.addEventListener('click', () => {
    index = (index - 1 + productos.length) % productos.length; // bucle
    update();
  });

  nextBtn.addEventListener('click', () => {
    index = (index + 1) % productos.length; // bucle
    update();
  });

  window.addEventListener('resize', update);
  update();
})();

// Swipe en catálogo
const catalogoTrack = document.querySelector('.catalogo-track');
let startX = 0;
let endX = 0;

catalogoTrack.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
});

catalogoTrack.addEventListener('touchmove', (e) => {
  endX = e.touches[0].clientX;
});

catalogoTrack.addEventListener('touchend', () => {
  let diff = startX - endX;
  if (diff > 50) { // swipe hacia izquierda
    moverCatalogo('next');
  } else if (diff < -50) { // swipe hacia derecha
    moverCatalogo('prev');
  }
});

// Función de mover catálogo (ya debe existir, solo asegúrate de llamarla)
function moverCatalogo(direccion) {
  const track = document.querySelector('.catalogo-track');
  const producto = document.querySelector('.catalogo-track .producto');
  const productoWidth = producto.offsetWidth + 10; // incluir margen
  if (direccion === 'next') {
    track.scrollBy({ left: productoWidth, behavior: 'smooth' });
  } else {
    track.scrollBy({ left: -productoWidth, behavior: 'smooth' });
  }
}

});

