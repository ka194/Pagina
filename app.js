
// Animación de números (estadísticas)
const counters = document.querySelectorAll('.stat-number');
const animateStats = () => {
  counters.forEach(counter => {
    const target = +counter.dataset.target;
    const update = () => {
      const current = +counter.innerText;
      const increment = target / 200;
      if (current < target) {
        counter.innerText = Math.ceil(current + increment);
        setTimeout(update, 10);
      } else {
        counter.innerText = target;
      }
    };
    update();
  });
};
animateStats();

// Navegación entre tarjetas (stacked cards)
const cards = document.querySelectorAll('.stacked-cards-container .card');
let current = 0;

function updateCards() {
  cards.forEach((card, index) => {
    card.classList.toggle('active', index === current);
  });
}

document.querySelector('.next')?.addEventListener('click', () => {
  current = (current + 1) % cards.length;
  updateCards();
});

document.querySelector('.prev')?.addEventListener('click', () => {
  current = (current - 1 + cards.length) % cards.length;
  updateCards();
});

// Swipe para móvil
let startX = 0;
const container = document.querySelector('.stacked-cards-container');
if (container) {
  container.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
  });

  container.addEventListener('touchend', (e) => {
    let endX = e.changedTouches[0].clientX;
    if (endX < startX - 50) current = (current + 1) % cards.length;
    else if (endX > startX + 50) current = (current - 1 + cards.length) % cards.length;
    updateCards();
  });
}

// ---- MENÚ RESPONSIVE ----
document.addEventListener("DOMContentLoaded",function () {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.header-nav');

  if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
  });
  }
})

