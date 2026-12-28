(function () {
  // Racine du site, identique à celle de menu.js
  const BASE = 'file:///C:/Users/FRTN5852/OneDrive - orange.com/AS Orange/V4/';

  const HEADER_HTML = `
    <header class="site-header">
      <div class="header-top">
        <a class="brand" href="${BASE}index.html">
          <img src="${BASE}images/logo-as-orange-football.jpg" alt="Logo AS Orange Cesson Football">
          <div class="brand-text">
            <h1>AS Orange Cesson Football</h1>
            <p class="slogan">On travaille ensemble, on joue ensemble</p>
          </div>
        </a>
        <div class="header-actions">
          <button id="btn-theme-light" class="icon-btn" aria-label="Mode clair" title="Mode clair">☀️</button>
          <button id="btn-theme-dark" class="icon-btn active" aria-label="Mode sombre" title="Mode sombre">🌙</button>
          Menu<button id="burger" class="icon-btn burger" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="main-menu">
            <span></span><span></span><span></span>
          </button>
          <a href="https://www.orange-business.com/fr" target="_blank" rel="noopener noreferrer">
              <img class="business-logo" src="${BASE}images/orange-business.png" alt="Orange Business">
          </a>
        </div>
      </div>
      <div class="header-line"></div>
      <nav id="main-menu" class="main-menu"></nav>
    </header>`;

  const container = document.getElementById('site-header');
  if (container) {
    container.outerHTML = HEADER_HTML;
  }
})();
