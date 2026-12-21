/*
 * FRC — Données éditables du site.
 * ------------------------------------------------------------
 * Modifiez UNIQUEMENT les textes entre guillemets.
 * Tout est affiché comme du texte brut (jamais interprété en HTML),
 * donc aucun risque d'injection, même avec des caractères spéciaux.
 */

export const CONFIG = Object.freeze({
  // Date de réponse du staff (AAAA-MM-JJ), utilisée pour le compte à rebours.
  responseDate: '2026-12-27',
  // Nombre d'emplacements membres affichés.
  memberSlots: 21,
});

// Branches de l'organisation (utilisées par les filtres de la section Membres).
export const BRANCHES = Object.freeze({
  direccion: 'Dirección',
  gobierno: 'Gobierno',
  guardia: 'Guardia',
  operaciones: 'Operaciones',
});

/*
 * MEMBRES — 21 emplacements.
 * name   : pseudo du personnage
 * rank   : rang (ex. Capitán, Teniente, Soldado, Novato…)
 * role   : poste précis (ex. Ministro del Interior, Comandante de la Guardia…)
 * branch : 'direccion' | 'gobierno' | 'guardia' | 'operaciones' (ou '' si non attribué)
 * bio    : courte présentation du personnage
 * Laissez name vide pour un emplacement libre.
 */
const empty = () => ({ name: '', rank: '', role: '', branch: '', bio: '' });

export const MEMBERS = Object.freeze([
  {
    name: 'Efran',
    rank: 'El Jefe',
    role: 'Amadeo Alvarez',
    branch: 'direccion',
    bio: 'Fondateur et chef de la Fuerza. A déjà dirigé deux projets Cayo Perico aux côtés de Zirelia, ainsi que le groupe des Grinners. Porte la vision, le recrutement et la diplomatie du groupe.',
  },
  {
    name: 'Smoke',
    rank: 'El Segundo',
    role: 'Salazar Rodriguez',
    branch: 'direccion',
    bio: 'Déjà Segundo d’Efran sur le dernier projet Cayo Perico. Bras droit du Jefe : organisation interne, encadrement des membres, relais sur le terrain.',
  },
  { name: 'myvcz', rank: 'Miembro', role: 'Mejan Azmaja', branch: '', bio: '' },
  { name: 'adshoot62x', rank: 'Miembro', role: 'Julian Ramirez', branch: '', bio: '' },
  { name: '.xhubi.', rank: 'Miembro', role: 'Noa Alvarez', branch: '', bio: '' },
  { name: 'Alessio.io_79', rank: 'Miembro', role: 'Raúl Suárez', branch: '', bio: '' },
  { name: 'sosolafaille', rank: 'Miembro', role: 'Xiomaja Azmaja', branch: '', bio: '' },
  { name: 'Zarkyoomgl', rank: 'Miembro', role: 'Salvador Rodriguez', branch: '', bio: '' },
  { name: 'Skullyv5', rank: 'Miembro', role: 'Skully Alejandro Valdés Cardenas', branch: '', bio: '' },
  { name: 'Tazz07', rank: 'Miembro', role: 'Nom RP à compléter', branch: '', bio: '' },
  { name: 'RmZ_Z', rank: 'Miembro', role: 'Nom RP à compléter', branch: '', bio: '' },
  { name: 'Maxence2512', rank: 'Miembro', role: 'Nom RP à compléter', branch: '', bio: '' },
  { name: 'Kiyatsune', rank: 'Miembro', role: 'Nom RP à compléter', branch: '', bio: '' },
  { name: 'djena_nord_gt', rank: 'Miembro', role: 'Nom RP à compléter', branch: '', bio: '' },
  { name: 'hkvxf', rank: 'Miembro', role: 'Nom RP à compléter', branch: '', bio: '' },
  { name: 'tao.torres', rank: 'Miembro', role: 'Nom RP à compléter', branch: '', bio: '' },
  { name: 'nioxxx0572', rank: 'Miembro', role: 'Nom RP à compléter', branch: '', bio: '' },
  { name: 'gabzerr22', rank: 'Miembro', role: 'Nom RP à compléter', branch: '', bio: '' },
  { name: 'lenny0907', rank: 'Miembro', role: 'Nom RP à compléter', branch: '', bio: '' },
  { name: 'clubbaba', rank: 'Miembro', role: 'Nom RP à compléter', branch: '', bio: '' },
  { name: 'cheriedarlingg', rank: 'Miembro', role: 'Nom RP à compléter', branch: '', bio: '' },
].map(Object.freeze));

// Catégories de véhicules (onglets de la section Véhicules).
export const VEHICLE_CATEGORIES = Object.freeze([
  { id: 'terrestres', label: 'Terrestres' },
  { id: 'aeriens', label: 'Aériens' },
]);

/*
 * VÉHICULES
 * category : id d'une catégorie ci-dessus
 * model    : nom du modèle en jeu
 * img      : nom du fichier dans assets/img/vehiculos/ (sans extension)
 * zone     : 'offroad' (autorisé sur l'enceinte de l'île) | 'ville' (route uniquement) | 'air'
 * usage    : à quoi il sert
 */
export const VEHICLES = Object.freeze([
  { category: 'terrestres', model: 'Dodge Ram', img: 'ram', zone: 'offroad', usage: '' },
  { category: 'terrestres', model: 'Bison HF', img: 'bison', zone: 'offroad', usage: '' },
  { category: 'terrestres', model: 'Brabus 500', img: 'brabus500', zone: 'offroad', usage: '' },
  { category: 'terrestres', model: 'Brabus 800', img: 'brabus800', zone: 'ville', usage: '' },
  { category: 'terrestres', model: 'Komoda', img: 'komoda', zone: 'ville', usage: '' },
  { category: 'terrestres', model: 'Griffon', img: 'griffon', zone: 'offroad', usage: '' },
  { category: 'terrestres', model: 'Mesa XL', img: 'mesaxl', zone: 'offroad', usage: '' },
  { category: 'terrestres', model: 'Rebla GTS', img: 'rebla', zone: 'ville', usage: '' },
  { category: 'aeriens', model: 'Cargobob', img: 'cargobob', zone: 'air', usage: 'Ravitaillement de l’île, matériel lourd et extractions.' },
].map(Object.freeze));

// Libellés des zones d'utilisation.
export const VEHICLE_ZONES = Object.freeze({
  offroad: 'Tout-terrain',
  ville: 'Ville uniquement',
  air: 'Transport lourd',
});
