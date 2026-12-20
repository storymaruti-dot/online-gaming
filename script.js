const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const searchInput = document.getElementById('gameSearch');
const gameCards = [...document.querySelectorAll('.game-card')];
const noResults = document.getElementById('noResults');

document.getElementById('year').textContent = new Date().getFullYear();

menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  gameCards.forEach(card => {
    const matches = card.dataset.name.toLowerCase().includes(query) || card.dataset.category.toLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) visible++;
  });
  noResults.hidden = visible !== 0;
});

document.querySelectorAll('[data-filter]').forEach(link => {
  link.addEventListener('click', () => {
    const category = link.dataset.filter;
    searchInput.value = category;
    searchInput.dispatchEvent(new Event('input'));
    document.getElementById('games').scrollIntoView({ behavior: 'smooth' });
  });
});
