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
  memberSlots: 25,
});

// Branches de l'organisation (utilisées par les filtres de la section Membres).
export const BRANCHES = Object.freeze({
  direccion: 'Dirección',
  gobierno: 'Gobierno',
  guardia: 'Guardia',
  operaciones: 'Operaciones',
});

/*
 * MEMBRES — 25 emplacements.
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
    role: 'Lead du projet',
    branch: 'direccion',
    bio: 'Fondateur et chef de la Fuerza. A déjà dirigé deux projets Cayo Perico aux côtés de Zirelia, ainsi que le groupe des Grinners. Porte la vision, le recrutement et la diplomatie du groupe.',
  },
  {
    name: 'Smok',
    rank: 'El Segundo',
    role: 'Co-lead du projet',
    branch: 'direccion',
    bio: 'Bras droit du Jefe. Gère l’organisation interne, encadre les membres et fait le relais sur le terrain.',
  },
  empty(), empty(), empty(), empty(), empty(),
  empty(), empty(), empty(), empty(), empty(),
  empty(), empty(), empty(), empty(), empty(),
  empty(), empty(), empty(), empty(), empty(),
  empty(), empty(), empty(),
].map(Object.freeze));

// Catégories de véhicules (onglets de la section Véhicules).
export const VEHICLE_CATEGORIES = Object.freeze([
  { id: 'terrestres', label: 'Terrestres' },
  { id: 'blindes', label: 'Blindés' },
  { id: 'aeriens', label: 'Aériens' },
  { id: 'maritimes', label: 'Maritimes' },
  { id: 'motos', label: 'Motos' },
]);

/*
 * VÉHICULES — à compléter.
 * category : id d'une catégorie ci-dessus
 * model    : nom du modèle en jeu
 * usage    : à quoi il sert (convoi, patrouille, escorte…)
 * Laissez model vide pour afficher un emplacement « à compléter ».
 */
const slot = (category) => ({ category, model: '', usage: '' });

export const VEHICLES = Object.freeze([
  slot('terrestres'), slot('terrestres'), slot('terrestres'), slot('terrestres'),
  slot('blindes'), slot('blindes'), slot('blindes'),
  slot('aeriens'), slot('aeriens'), slot('aeriens'),
  slot('maritimes'), slot('maritimes'), slot('maritimes'),
  slot('motos'), slot('motos'), slot('motos'),
].map(Object.freeze));
