/* favoris */
document.querySelectorAll('.fav').forEach(function (bouton) {
    const cle = 'fav-' + bouton.dataset.favKey;

    bouton.setAttribute('aria-pressed', localStorage.getItem(cle) === '1');

    bouton.addEventListener('click', function () {
        const actif = bouton.getAttribute('aria-pressed') !== 'true';
        bouton.setAttribute('aria-pressed', actif);
        localStorage.setItem(cle, actif ? '1' : '0');
    });
});


/* DONNÉES 
const ORACLE_GE = [
    'Le Soleil', 'La Rose', 'Le Printemps', 'Le Feu', 'Les Tours', 'Les Deux Cœurs',
    'Les Chiffres', "L'Araignée", "L'Escargot", 'Le Bateau', 'Le Lion', 'Le Poignard',
    'Le Papillon', 'La Pensée', 'Les Symboles sexuels', 'La Route', "L'Étoile", 'La Cigogne',
    "L'Argent", 'Les Deux Flûtes', 'Les Trois Lunes', 'La Bougie', 'Les Outils', "L'Été",
    "Le Point d'exclamation", 'Le Désert', "L'Oiseau", 'Le Cadeau', 'La Poignée de mains',
    'La Balance', 'Le Chien', 'Le Serpent', 'Le Stéthoscope', "L'Écureuil", "L'Hôpital",
    'Le Cœur partagé', 'Le Coquillage', "L'Éléphant", 'Le Rat', 'Les Papiers', "L'Hiver",
    'Les Flèches', 'La Harpe', 'La Justice', 'La Jeune fille', 'Le Jeune homme', 'La Femme',
    "L'Homme", 'La Consultante', 'Le Consultant', 'La Femme âgée', "L'Homme âgé",
    'La Flûte brisée', 'La Campagne', "L'Automne", 'La Pyramide', 'Le Lynx', 'La Croix',
    'La Chauve-souris', 'La Colombe', 'Le Parchemin'
];
const CARTES_OUVERTES = [1];   // numéros dont la page existe déjà

STOCKAGE 
const lire = (cle, defaut) => {
    try { return JSON.parse(localStorage.getItem(cle)) ?? defaut; }
    catch { return defaut; }
};
const ecrire = (cle, valeur) => localStorage.setItem(cle, JSON.stringify(valeur));

FONCTIONS PURES 
const pageCourante = () => location.pathname.split('/').pop() || 'index.html';

const ajouterUnique = (liste, item) => (liste.includes(item) ? liste : [...liste, item]);

const basculerFavori = (favoris, cle, infos) => {
    const { [cle]: retire, ...reste } = favoris;
    return retire ? reste : { ...favoris, [cle]: infos };
};

const tuile = (nom, index, vues) => {
    const n = index + 1;
    const href = CARTES_OUVERTES.includes(n) ? `carte_ge_${n}.html` : '#';
    const vue = vues.includes(n) ? ' tile--seen' : '';
    return `<li id="carte-${n}"><a href="${href}" class="tile${vue}">
        <span class="tile__image" data-img="img/oracle-ge/${n}.jpg" role="img" aria-label="${nom}"></span>
        <span class="tile__name">${n}. ${nom}</span></a></li>`;
};

AFFICHAGE
const afficherGrille = () => {
    const grille = document.querySelector('[data-grille="oracle-ge"]');
    if (grille) grille.innerHTML = ORACLE_GE.map((nom, i) => tuile(nom, i, lire('vues', []))).join('');
};

const appliquerImages = () =>
    document.querySelectorAll('[data-img]').forEach(el =>
        el.style.setProperty('--img', `url(${el.dataset.img})`));

const afficherProgression = () => {
    const el = document.querySelector('[data-progression]');
    if (el) el.textContent = `${lire('vues', []).length} / ${ORACLE_GE.length} cartes découvertes`;
};

const afficherFavoris = () => {
    const conteneur = document.querySelector('[data-favoris]');
    if (!conteneur) return;
    const entrees = Object.values(lire('favoris', {}));
    conteneur.replaceChildren(...(entrees.length
        ? entrees.map(({ label, href }) => {
            const lien = Object.assign(document.createElement('a'), { href, className: 'menu__item' });
            const texte = Object.assign(document.createElement('span'), { className: 'menu__label', textContent: label });
            lien.append(texte);
            return lien;
        })
        : [Object.assign(document.createElement('p'), { className: 'empty', textContent: 'Aucun favori pour le moment.' })]));
};

const activerOnglet = () =>
    document.querySelectorAll('.tabbar__item').forEach(lien => {
        const actif = lien.getAttribute('href') === pageCourante();
        lien.classList.toggle('tabbar__item--active', actif);
        if (actif) lien.setAttribute('aria-current', 'page');
    });

PROGRESSION 
const marquerVue = () => {
    const carte = document.querySelector('[data-carte]');
    if (carte) ecrire('vues', ajouterUnique(lire('vues', []), Number(carte.dataset.carte)));
};

FAVORIS (délégation d'événements) 
const initFavoris = () => {
    const favoris = lire('favoris', {});
    document.querySelectorAll('.fav').forEach(b =>
        b.setAttribute('aria-pressed', b.dataset.favKey in favoris));

    document.addEventListener('click', ({ target }) => {
        const bouton = target.closest('.fav');
        if (!bouton) return;
        const { favKey, favLabel } = bouton.dataset;
        const maj = basculerFavori(lire('favoris', {}), favKey, { label: favLabel, href: pageCourante() });
        ecrire('favoris', maj);
        bouton.setAttribute('aria-pressed', favKey in maj);
    });
};

 INIT 
marquerVue();
afficherGrille();
appliquerImages();
afficherProgression();
afficherFavoris();
activerOnglet();
initFavoris();

*/