document.addEventListener('DOMContentLoaded', async () => {
  const root = document.body.dataset.root || '';

  // Thème : sombre par défaut
  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  };
  applyTheme(localStorage.getItem('theme') || 'dark');

  // Chargement d'un fragment HTML (en-tête ou pied de page)
  const loadFragment = async (targetId, file) => {
    const target = document.getElementById(targetId);
    if (!target) return;
    const response = await fetch(root + file);
    const html = (await response.text()).replaceAll('__ROOT__', root);
    target.innerHTML = html;
  };

  await loadFragment('en-tete', 'en-tete.html');
  await loadFragment('pied-de-page', 'footer.html');

  // Date de génération
  const dateSpan = document.getElementById('date-generation');
  if (dateSpan) {
    dateSpan.textContent = new Date().toLocaleDateString('fr-FR', {
      day: '2-digit', month: 'long', year: 'numeric'
    });
  }

  // Boutons de thème
  const btnLight = document.getElementById('btn-theme-light');
  const btnDark = document.getElementById('btn-theme-dark');
  const updateThemeButtons = () => {
    const current = document.documentElement.dataset.theme;
    btnLight?.classList.toggle('active', current === 'light');
    btnDark?.classList.toggle('active', current === 'dark');
  };
  btnLight?.addEventListener('click', () => { applyTheme('light'); updateThemeButtons(); });
  btnDark?.addEventListener('click', () => { applyTheme('dark'); updateThemeButtons(); });
  updateThemeButtons();

  // Menu burger
  const burger = document.getElementById('burger');
  const menu = document.getElementById('main-menu');
  burger?.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen);
  });

  // Sous-menus dépliables
  document.querySelectorAll('.sub-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const parent = button.parentElement;
      const isOpen = parent.classList.toggle('open');
      button.setAttribute('aria-expanded', isOpen);
    });
  });
});

