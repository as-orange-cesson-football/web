(function () {
  // Racine du site. Mettre '/' si le site est à la racine du domaine.
  // Si le site est dans un sous-dossier (ex. https://exemple.fr/cesson/), mettre '/cesson/'.
  const BASE = 'file:///C:/Users/FRTN5852/OneDrive - orange.com/AS Orange/V4/';

  const FLAG_BE = '<svg class="flag" viewBox="0 0 3 2" aria-hidden="true" focusable="false"><rect width="1" height="2" fill="#000000"/><rect x="1" width="1" height="2" fill="#FDDA24"/><rect x="2" width="1" height="2" fill="#EF3340"/></svg>';
  const FLAG_NL = '<svg class="flag" viewBox="0 0 9 6" aria-hidden="true" focusable="false"><rect width="9" height="2" fill="#AE1C28"/><rect y="2" width="9" height="2" fill="#FFFFFF"/><rect y="4" width="9" height="2" fill="#21468B"/></svg>';

  // Structure du menu. Les chemins sont relatifs à la racine du site (BASE).
  const MENU = [
    { label: 'Accueil', href: 'index.html' },
    { label: 'Le club', href: 'le-club/index.html' },
    { label: 'La saison en cours', href: 'saisons/index.html' },
    {
      label: 'Mécénat',
      children: [
        { label: 'Tournoi international Amsterdam 2018', href: 'mecenat/tournoi-international-amsterdam-2018/index.html' },
        { label: 'Jeux européens du Sport Entreprise 2017', href: 'mecenat/jeux-europeens-sport-entreprise-2017/index.html' },
        { label: 'Jeux Mondiaux du Sport Entreprise 2016', href: 'mecenat/jeux-mondiaux-sport-entreprise-2016/index.html' },
        { label: 'Jeux européens du Sport Entreprise 2015', href: 'mecenat/jeux-europeens-sport-entreprise-2015/index.html' },
        { label: 'Jeux européens du Sport Entreprise 2011', href: 'mecenat/jeux-europeens-sport-entreprise-2011/index.html' },
        { label: 'Jeux nationaux du Sport Entreprise 2010', href: 'mecenat/jeux-nationaux-sport-entreprise-2010/index.html' },
        { label: 'Jeux européens du Sport Entreprise 2009', href: 'mecenat/jeux-europeens-sport-entreprise-2009/index.html' },
        { label: 'Tournoi international de Barcelone 2008', href: 'mecenat/tournoi-international-barcelone-2008/index.html' },
        { label: 'Jeux européens du Sport Entreprise 2007', href: 'mecenat/jeux-europeens-sport-entreprise-2007/index.html' },
        { label: 'Tournoi international Prague 2006', href: 'mecenat/tournoi-international-prague-2006/index.html' },
        { label: 'Jeux européens du Sport Entreprise 2005', href: 'mecenat/jeux-europeens-sport-entreprise-2005/index.html' },
        { label: 'Jeux nationaux du Sport Entreprise 2004', href: 'mecenat/jeux-nationaux-sport-entreprise-2004/index.html' },
        { label: 'Jeux européens du Sport Entreprise 2003', href: 'mecenat/jeux-europeens-sport-entreprise-2003/index.html' }
      ]
    },
    { label: 'Challenge Laurent Cardebat et Philippe Le Gall', href: 'challenge-laurent-cardebat-philippe-le-gall/index.html' },
    { 
      label: 'Liens',
      children: [
        { label: 'Fédération française de footbal', href: 'https://www.fff.fr/', external: true },
        { label: 'Fédération française de Sport Entreprise', href: 'https://ffse.fr/', external: true },
        { label: 'Ligue de Bretagne de football', href: 'https://footbretagne.fff.fr/wp-content/uploads/sites/12/prehome/prehome/index.html', external: true },
        { label: 'District Ille et vilaine de football', href: 'https://foot35.fff.fr/', external: true },
        { label: 'Loi du jeu', href: 'https://www.theifab.com/fr/laws-of-the-game-documents/?language=all&year=2026%2F27', external: true },
      ]
     }
  ];

  // Construit un <li> (lien simple ou sous-menu), récursivement
  function renderItem(item) {
    if (item.children) {
      const sub = item.children.map(renderItem).join('');
      return `
        <li class="has-sub">
          <button class="sub-toggle" aria-expanded="false">${item.label}</button>
          <ul class="submenu">${sub}</ul>
        </li>`;
    }
    const icon = item.flag ? item.flag : '';
    if (item.external) {
      return `<li><a href="${item.href}" target="_blank" rel="noopener noreferrer">${icon}${item.label}</a></li>`;
    }
    return `<li><a href="${BASE}${item.href}">${icon}${item.label}</a></li>`;  }

  // Génère le menu dans l'élément <nav id="main-menu">
  function renderMenu(nav) {
    nav.innerHTML = `<ul>${MENU.map(renderItem).join('')}</ul>`;
  }

  const nav = document.getElementById('main-menu');
  if (nav) {
    renderMenu(nav);
  }
})();
