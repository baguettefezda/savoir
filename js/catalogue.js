const CHEMIN_DONNEES = 'data/cours.json';

const etat = {
  cours: [],
  categorie: 'Toutes',
  niveau: 'Tous',
  requete: ''
};

function normaliser(texte) {
  return texte
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function echapper(texte) {
  const noeud = document.createElement('div');
  noeud.textContent = String(texte);
  return noeud.innerHTML;
}

function formaterPrix(prix) {
  return prix === 0 ? 'Gratuit' : `${prix}\u00A0DT`;
}

function formaterDuree(heures) {
  return `${heures} h`;
}

function carte(cours) {
  return `
    <article class="course-card theme-${echapper(cours.theme)}">
      <div class="course-card__top">
        <span class="badge">${echapper(cours.categorie)}</span>
        <span class="badge badge--ghost">${echapper(cours.niveau)}</span>
      </div>
      <h3 class="course-card__title">
        <a href="fiche.html?id=${encodeURIComponent(cours.id)}">${echapper(cours.titre)}</a>
      </h3>
      <p class="course-card__desc">${echapper(cours.description)}</p>
      <dl class="course-meta">
        <div><dt>Durée</dt><dd>${formaterDuree(cours.duree)}</dd></div>
        <div><dt>Prix</dt><dd>${formaterPrix(cours.prix)}</dd></div>
      </dl>
      <div class="course-card__footer">
        <span class="course-card__teacher">Par ${echapper(cours.formateur)}</span>
        <a class="btn btn--ghost btn--small" href="fiche.html?id=${encodeURIComponent(cours.id)}">Voir le cours</a>
      </div>
    </article>
  `;
}

function coursVisibles() {
  return etat.cours;
}

function afficher(cours) {
  const liste = document.querySelector('#liste-cours');
  const vide = document.querySelector('#etat-vide');
  if (!liste) return;

  liste.innerHTML = cours.map(carte).join('');
  if (vide) vide.hidden = cours.length !== 0;
}

function majCompteur(nombre) {
  const compteur = document.querySelector('#compteur');
  if (!compteur) return;
  compteur.textContent = nombre === 0
    ? 'Aucun cours'
    : `${nombre} cours ${nombre > 1 ? 'disponibles' : 'disponible'}`;
}

function rafraichir() {
  const visibles = coursVisibles();
  afficher(visibles);
  majCompteur(visibles.length);
}

async function chargerCours() {
  const reponse = await fetch(CHEMIN_DONNEES);
  if (!reponse.ok) {
    throw new Error(`Chargement impossible (${reponse.status})`);
  }
  return reponse.json();
}

async function initialiser() {
  const liste = document.querySelector('#liste-cours');
  if (!liste) return;

  try {
    etat.cours = await chargerCours();
    rafraichir();
  } catch (erreur) {
    liste.innerHTML = `
      <p class="empty-state">
        Le catalogue est momentanément indisponible. Vérifiez que le site est servi
        par un serveur HTTP, puis rechargez la page.
      </p>
    `;
  }
}

async function initialiserVedettes() {
  const conteneur = document.querySelector('#cours-vedettes');
  if (!conteneur) return;

  try {
    const cours = await chargerCours();
    const vedettes = [...cours].sort((a, b) => b.note - a.note).slice(0, 3);
    conteneur.innerHTML = vedettes.map(carte).join('');
  } catch (erreur) {
    conteneur.innerHTML = `
      <p class="empty-state">Les cours à la une sont momentanément indisponibles.</p>
    `;
  }
}

initialiser();
initialiserVedettes();
