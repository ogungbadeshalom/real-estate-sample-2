// Navbar scroll effect
const nav = document.querySelector('nav');
const hero = document.querySelector('.hero');

const observer = new IntersectionObserver(
  ([entry]) => nav.classList.toggle('scrolled', !entry.isIntersecting),
  { rootMargin: '-64px 0px 0px 0px' }
);
if (hero) observer.observe(hero);

// Smooth scroll for nav links
document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Category filter
function filterProperties(category) {
  clearNeighborhoodHighlight();
  const cards = document.querySelectorAll('.property-card');
  cards.forEach(card => {
    if (card.dataset.category === category) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
  document.getElementById('currentFilter').textContent =
    category.charAt(0).toUpperCase() + category.slice(1);
  document.getElementById('filterClear').style.display = 'inline';
  document.querySelectorAll('.category-card').forEach(c => {
    c.style.opacity = c.dataset.filter === category ? '1' : '0.5';
  });
}

// Location filter (neighborhoods)
function filterByLocation(location) {
  clearCategoryHighlight();
  const cards = document.querySelectorAll('.property-card');
  cards.forEach(card => {
    if (card.dataset.location === location) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
  const names = { ikoyi: 'Ikoyi', vi: 'Victoria Island', lekki: 'Lekki', 'banana-island': 'Banana Island' };
  document.getElementById('currentFilter').textContent = names[location] || location;
  document.getElementById('filterClear').style.display = 'inline';
  document.querySelectorAll('.hood-card').forEach(h => {
    h.style.opacity = h.dataset.location === location ? '1' : '0.5';
  });
}

function clearFilter() {
  document.querySelectorAll('.property-card').forEach(c => c.classList.remove('hidden'));
  document.getElementById('currentFilter').textContent = 'All Properties';
  document.getElementById('filterClear').style.display = 'none';
  clearCategoryHighlight();
  clearNeighborhoodHighlight();
}

function clearCategoryHighlight() {
  document.querySelectorAll('.category-card').forEach(c => c.style.opacity = '1');
}

function clearNeighborhoodHighlight() {
  document.querySelectorAll('.hood-card').forEach(h => h.style.opacity = '1');
}

document.getElementById('filterClear').style.display = 'none';

// Hamburger menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('open');
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('open');
      navLinks.classList.remove('active');
    });
  });
}
