// Small interactions for the practice homepage.
(() => {
  const searchToggle = document.getElementById('searchToggle');
  const searchPanel = document.getElementById('searchPanel');
  const searchInput = document.getElementById('siteSearch');
  const searchClose = document.getElementById('searchClose');
  const searchForm = document.getElementById('siteSearchForm');
  const searchHint = document.getElementById('searchHint');
  const toast = document.getElementById('toastMessage');
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 3200);
  }

  function openSearch() {
    searchPanel.hidden = false;
    searchToggle.setAttribute('aria-expanded', 'true');
    searchInput.focus();
  }

  function closeSearch() {
    searchPanel.hidden = true;
    searchToggle.setAttribute('aria-expanded', 'false');
    searchToggle.focus();
  }

  searchToggle.addEventListener('click', () => {
    if (searchPanel.hidden) openSearch();
    else closeSearch();
  });
  searchClose.addEventListener('click', closeSearch);

  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
      searchHint.textContent = 'Please type a word to search this page.';
      searchInput.focus();
      return;
    }
    const searchable = [...document.querySelectorAll('main h1, main h2, main h3, main p, main a')];
    const match = searchable.find((element) => element.textContent.toLowerCase().includes(query));
    if (match) {
      searchPanel.hidden = true;
      searchToggle.setAttribute('aria-expanded', 'false');
      match.scrollIntoView({ behavior: 'smooth', block: 'center' });
      showToast(`Found a result for “${query}”.`);
    } else {
      searchHint.textContent = `No matching content found for “${query}”. Try AI, gaming, robotics, data center, or automotive.`;
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !searchPanel.hidden) closeSearch();
  });

  // Close the mobile navigation after a visitor chooses an in-page link.
  document.querySelectorAll('#mainNav a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      const nav = document.getElementById('mainNav');
      if (window.innerWidth < 992 && nav.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });
})();
