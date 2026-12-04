const ORACLE_GE = [
    'Le Soleil', 'La Rose', 'Le Printemps', 'Le Feu', 'Les Tours', 'Les Deux Cœurs', 'Les Chiffres',
    "L'Araignée", "L'Escargot", 'Le Bateau', 'Le Lion', 'Le Poignard', 'Le Papillon', 'La Pensée',
    'Les Symboles sexuels', 'La Route', "L'Étoile", 'La Cigogne', "L'Argent", 'Les Deux Flûtes',
    'Les Trois Lunes', 'La Bougie', 'Les Outils', "L'Été", "Le Point d'exclamation", 'Le Désert',
    "L'Oiseau", 'Le Cadeau', 'La Poignée de mains', 'La Balance', 'Le Chien', 'Le Serpent',
    'Le Stéthoscope', "L'Écureuil", "L'Hôpital", 'Le Cœur partagé', 'Le Coquillage', "L'Éléphant",
    'Le Rat', 'Les Papiers', "L'Hiver", 'Les Flèches', 'La Harpe', 'La Justice', 'La Jeune fille',
    'Le Jeune homme', 'La Femme', "L'Homme", 'La Consultante', 'Le Consultant', 'La Femme âgée',
    "L'Homme âgé", 'La Flûte brisée', 'La Campagne', "L'Automne", 'La Pyramide', 'Le Lynx',
    'La Croix', 'La Chauve-souris', 'La Colombe', 'Le Parchemin'
];
const CARTES_OUVERTES = [1];                          // numéros dont la page existe déjà
const CATEGORIES = { jeu: 'Jeux', carte: 'Cartes' };  // préfixe de clé → titre de section

/* OUTILS */
const $ = sel => document.querySelector(sel);
const page = location.pathname.split('/').pop();
const lire = (cle, defaut) => { try { return JSON.parse(localStorage.getItem(cle)) ?? defaut; } catch { return defaut; } };
const ecrire = (cle, valeur) => localStorage.setItem(cle, JSON.stringify(valeur));
const el = (balise, classe, props = {}, ...enfants) => {
    const noeud = Object.assign(document.createElement(balise), { className: classe, ...props });
    noeud.append(...enfants);
    return noeud;
};
const item = (href, texte) => el('li', '', {}, el('a', 'favs__link', { href, textContent: texte }));

/* DONNÉES */
const vues = lire('vues', []);
const favoris = lire('favoris', {});

/* AFFICHAGE */
$('[data-grille]')?.replaceChildren(...ORACLE_GE.map((nom, i) => {
    const n = i + 1;
    const tuile = el('li', '', { id: `carte-${n}` });
    tuile.innerHTML = `<a href="${CARTES_OUVERTES.includes(n) ? `carte_ge_${n}.html` : '#'}" class="tile${vues.includes(n) ? ' tile--seen' : ''}">
        <span class="tile__image" data-img="img/oracle-ge/${n}.jpg" role="img" aria-label="${nom}"></span>
        <span class="tile__name">${n}. ${nom}</span></a>`;
    return tuile;
}));
document.querySelectorAll('[data-img]').forEach(e => e.style.setProperty('--img', `url(${e.dataset.img})`));
$('[data-progression]')?.append(`${vues.length} / ${ORACLE_GE.length} cartes découvertes`);

const sections = Object.entries(CATEGORIES).flatMap(([prefixe, titre]) => {
    const liste = Object.entries(favoris).filter(([cle]) => cle.startsWith(prefixe + '-'));
    return liste.length ? [el('section', 'favs', {},
        el('h2', 'favs__title', { textContent: titre }),
        el('ul', 'favs__list', {}, ...liste.map(([, { label, href }]) => item(href, label))))] : [];
});
$('[data-favoris]')?.replaceChildren(...(sections.length ? sections : [el('p', 'empty', { textContent: 'Aucun favori pour le moment.' })]));

$('[data-pseudo]')?.append(lire('pseudo', 'Invité'));
$('[data-compte-favoris]')?.replaceChildren(...Object.values(favoris).slice(0, 3)
    .map(({ label, href }) => el('a', 'circles__item', { href, title: label, textContent: label[0] })));
$('[data-recents]')?.replaceChildren(...vues.slice(-3).reverse()
    .map(n => item(`carte_ge_${n}.html`, `${n}. ${ORACLE_GE[n - 1]}`)));
$('[data-liste-cartes]')?.replaceChildren(...ORACLE_GE.map((nom, i) =>
    item(CARTES_OUVERTES.includes(i + 1) ? `carte_ge_${i + 1}.html` : '#', `${i + 1}. ${nom}`)));

document.querySelectorAll('.tabbar__item').forEach(lien => {
    const actif = lien.getAttribute('href') === page;
    lien.classList.toggle('tabbar__item--active', actif);
    if (actif) lien.setAttribute('aria-current', 'page');
});
document.querySelectorAll('.fav').forEach(b => b.setAttribute('aria-pressed', b.dataset.favKey in favoris));

/* PROGRESSION */
const carte = $('[data-carte]');
if (carte) ecrire('vues', [...new Set([...vues, Number(carte.dataset.carte)])]);

/* ÉVÉNEMENTS (délégation) */
document.addEventListener('click', ({ target }) => {
    if (target.closest('.back')) return history.back();
    const bouton = target.closest('.fav');
    if (!bouton) return;
    const { favKey, favLabel } = bouton.dataset;
    const maj = lire('favoris', {});
    if (favKey in maj) delete maj[favKey]; else maj[favKey] = { label: favLabel, href: page };
    ecrire('favoris', maj);
    bouton.setAttribute('aria-pressed', favKey in maj);
});
