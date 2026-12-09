/* DONNÉES FIXES */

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

// Numéros des cartes dont la page existe déjà
const CARTES_OUVERTES = [1];

// Début de la clé d'un favori -> titre de la section sur la page Favoris
const CATEGORIES = {
    jeu: 'Jeux',
    carte: 'Cartes'
};


/* PHP (a faire) */

// PHP : numéros des cartes vues par l'utilisateur, ex. [1, 5]
const vues = [];

// PHP : favoris de l'utilisateur, ex. :
// { 'carte-ge-1': { label: 'Oracle de Gé – 1. Le Soleil', href: 'carte_ge_1.html' } }
const favoris = {};

// PHP : pseudo de l'utilisateur connecté ('Invité' sinon)
const pseudo = 'Invité';

// Appelée quand une page de carte est ouverte
function enregistrerVue(numero) {
    /*PHP : envoyer la vue au serveur, par exemple :
    fetch('api/vue.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ numero: numero })
    });*/
}

// Appelée au clic sur un cœur (actif = true pour ajouter, false pour retirer)
function enregistrerFavori(cle, label, lien, actif) {
    /* PHP : ajouter ou retirer le favori sur le serveur, par exemple :
    fetch('api/favori.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cle: cle, label: label, href: lien, actif: actif })
    });*/
}


// Nom de la page actuelle, ex. "accueil.html"
const pageActuelle = location.pathname.split('/').pop();

// Raccourci pour trouver un élément dans la page
function trouver(selecteur) {
    return document.querySelector(selecteur);
}

// Crée un élément HTML avec une classe et un texte
function creerElement(balise, classe, texte) {
    const element = document.createElement(balise);
    element.className = classe;
    if (texte) {
        element.textContent = texte;
    }
    return element;
}

// Crée un <li> contenant un lien (utilisé dans toutes les listes)
function creerItemListe(lien, texte) {
    const li = document.createElement('li');
    const a = creerElement('a', 'favs__link', texte);
    a.href = lien;
    li.append(a);
    return li;
}

// Donne l'adresse de la page d'une carte (ou '#' si elle n'existe pas encore)
function adresseCarte(numero) {
    if (CARTES_OUVERTES.includes(numero)) {
        return 'carte_ge_' + numero + '.html';
    }
    return '#';
}


/* AFFICHAGE DES PAGES */

// Page Oracle de Gé : la grille des cartes
function afficherGrille() {
    const grille = trouver('[data-grille]');
    if (!grille) {
        return;
    }

    for (let i = 0; i < ORACLE_GE.length; i++) {
        const numero = i + 1;
        const nom = ORACLE_GE[i];

        const li = document.createElement('li');

        const lien = creerElement('a', 'tile');
        lien.href = adresseCarte(numero);
        if (vues.includes(numero)) {
            lien.classList.add('tile--seen');
        }

        const image = creerElement('span', 'tile__image');
        image.dataset.img = 'img/oracle-ge/' + numero + '.jpg';
        image.setAttribute('role', 'img');
        image.setAttribute('aria-label', nom);

        const titre = creerElement('span', 'tile__name', numero + '. ' + nom);

        lien.append(image, titre);
        li.append(lien);
        grille.append(li);
    }
}

// Met l'image de fond sur tous les éléments qui ont un data-img
function afficherImages() {
    const images = document.querySelectorAll('[data-img]');
    for (const image of images) {
        image.style.setProperty('--img', 'url(' + image.dataset.img + ')');
    }
}

// Texte « X / nombre de cartes  »
function afficherProgression() {
    const zone = trouver('[data-progression]');
    if (zone) {
        zone.textContent = vues.length + ' / ' + ORACLE_GE.length + ' cartes découvertes';
    }
}

// Page Favoris : une section par catégorie (Jeux, Cartes)
function afficherFavoris() {
    const zone = trouver('[data-favoris]');
    if (!zone) {
        return;
    }

    let nombreAffiches = 0;

    for (const debut in CATEGORIES) {
        const section = creerElement('section', 'favs');
        section.append(creerElement('h2', 'favs__title', CATEGORIES[debut]));
        const liste = creerElement('ul', 'favs__list');

        for (const cle in favoris) {
            if (cle.startsWith(debut + '-')) {
                liste.append(creerItemListe(favoris[cle].href, favoris[cle].label));
                nombreAffiches++;
            }
        }

        // On n'ajoute la section que si elle contient au moins un favori
        if (liste.children.length > 0) {
            section.append(liste);
            zone.append(section);
        }
    }

    if (nombreAffiches === 0) {
        zone.append(creerElement('p', 'empty', 'Aucun favori pour le moment.'));
    }
}

// Page Profil : pseudo, 3 premiers favoris, 3 dernières cartes vues
function afficherCompte() {
    const zonePseudo = trouver('[data-pseudo]');
    if (zonePseudo) {
        zonePseudo.textContent = pseudo;
    }

    const zoneFavoris = trouver('[data-compte-favoris]');
    if (zoneFavoris) {
        const cles = Object.keys(favoris).slice(0, 3);
        for (const cle of cles) {
            const favori = favoris[cle];
            const rond = creerElement('a', 'circles__item', favori.label[0]);
            rond.href = favori.href;
            rond.title = favori.label;
            zoneFavoris.append(rond);
        }
    }

    const zoneRecents = trouver('[data-recents]');
    if (zoneRecents) {
        const derniers = vues.slice(-3).reverse();
        for (const numero of derniers) {
            const texte = numero + '. ' + ORACLE_GE[numero - 1];
            zoneRecents.append(creerItemListe(adresseCarte(numero), texte));
        }
    }
}

// Page d'une carte : menu déroulant avec la liste des cartes
function afficherListeCartes() {
    const liste = trouver('[data-liste-cartes]');
    if (!liste) {
        return;
    }

    for (let i = 0; i < ORACLE_GE.length; i++) {
        const numero = i + 1;
        liste.append(creerItemListe(adresseCarte(numero), numero + '. ' + ORACLE_GE[i]));
    }
}

// Barre du bas : met en avant l'icône de la page actuelle
function afficherBarreDuBas() {
    const icones = document.querySelectorAll('.tabbar__item');
    for (const icone of icones) {
        if (icone.getAttribute('href') === pageActuelle) {
            icone.classList.add('tabbar__item--active');
            icone.setAttribute('aria-current', 'page');
        }
    }
}

// Cœurs : plein si le favori existe, vide sinon
function afficherCoeurs() {
    const coeurs = document.querySelectorAll('.fav');
    for (const coeur of coeurs) {
        const estFavori = coeur.dataset.favKey in favoris;
        coeur.setAttribute('aria-pressed', estFavori);
    }
}


/* ACTIONS DE L'UTILISATEUR */

// Quand on ouvre une page de carte, on enregistre la vue
function gererVue() {
    const carte = trouver('[data-carte]');
    if (carte) {
        enregistrerVue(Number(carte.dataset.carte));
    }
}

// Un seul écouteur de clic pour toute la page
document.addEventListener('click', function (evenement) {
    // Flèche retour
    if (evenement.target.closest('.back')) {
        history.back();
        return;
    }

    // Cœur des favoris
    const coeur = evenement.target.closest('.fav');
    if (coeur) {
        const actif = coeur.getAttribute('aria-pressed') !== 'true';
        coeur.setAttribute('aria-pressed', actif);
        enregistrerFavori(coeur.dataset.favKey, coeur.dataset.favLabel, pageActuelle, actif);
    }
});


/* LANCEMENT */

afficherGrille();
afficherImages();
afficherProgression();
afficherFavoris();
afficherCompte();
afficherListeCartes();
afficherBarreDuBas();
afficherCoeurs();
gererVue();
