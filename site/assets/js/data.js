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
});

// Branches de l'organisation (utilisées par les filtres de la section Membres).
export const BRANCHES = Object.freeze({
  direccion: 'Dirección',
  gobierno: 'Gobierno',
  guardia: 'Guardia',
  operaciones: 'Operaciones',
});

/*
 * MEMBRES — le total, les rangs et l'organigramme du site se calculent à partir de cette liste.
 * name   : pseudo Discord (ne jamais mettre l'ID Discord ici : le site est public)
 * gameId : ID en jeu ('' si pas encore connu)
 * rank   : 'El Jefe' | 'El Segundo' | 'Capitán' | 'Teniente' | 'Soldado' | 'Novato'
 * rp     : prénom et nom RP ('' si pas encore connu)
 * branch : 'direccion' | 'gobierno' | 'guardia' | 'operaciones' ('' si aucune)
 * bio    : phrase de présentation ('' si pas encore reçue)
 */
export const MEMBERS = Object.freeze([
  {
    name: 'Efran',
    gameId: '99966',
    rank: 'El Jefe',
    rp: 'Amadeo Alvarez',
    branch: 'direccion',
    bio: 'Fondateur et chef de la Fuerza. A déjà dirigé deux projets Cayo Perico aux côtés de Zirelia, ainsi que le groupe des Grinners. Porte la vision, le recrutement et la diplomatie du groupe.',
  },
  {
    name: 'Smoke',
    gameId: '65516',
    rank: 'El Segundo',
    rp: 'Salazar Rodriguez',
    branch: 'direccion',
    bio: 'Déjà Segundo d’Efran sur le dernier projet Cayo Perico. Bras droit du Jefe : organisation interne, encadrement des membres, relais sur le terrain.',
  },
  { name: 'hkvxf', gameId: '52596', rank: 'Capitán', rp: '', branch: 'gobierno', bio: '' },
  { name: 'Tazz07', gameId: '315236', rank: 'Capitán', rp: 'Miguel', branch: 'guardia', bio: '' },
  { name: 'lenny0907', gameId: '10488', rank: 'Capitán', rp: '', branch: 'operaciones', bio: '' },
  { name: 'clubbaba', gameId: '312088', rank: 'Teniente', rp: '', branch: '', bio: '' },
  { name: 'Maxence2512', gameId: '263928', rank: 'Teniente', rp: '', branch: '', bio: '' },
  { name: 'sakzow', gameId: '68199', rank: 'Teniente', rp: '', branch: '', bio: '' },
  { name: 'myvcz', gameId: '205663', rank: 'Soldado', rp: 'Mejan Azmaja', branch: '', bio: '' },
  { name: 'adshoot62x', gameId: '247188', rank: 'Soldado', rp: 'Julián Ramírez', branch: '', bio: '' },
  { name: '.xhubi.', gameId: '144429', rank: 'Soldado', rp: 'Noa Alvarez', branch: '', bio: '' },
  { name: 'Alessio.io_79', gameId: '232375', rank: 'Soldado', rp: 'Raúl Suárez', branch: '', bio: '' },
  { name: 'sosolafaille', gameId: '318769', rank: 'Soldado', rp: 'Xiomaja Azmaja', branch: '', bio: '' },
  { name: 'Zarkyoomgl', gameId: '67117', rank: 'Soldado', rp: 'Salvador Rodriguez', branch: '', bio: '' },
  { name: 'Skullyv5', gameId: '183786', rank: 'Soldado', rp: 'Skully Alejandro Valdés Cardenas', branch: '', bio: '' },
  { name: 'RmZ_Z', gameId: '203223', rank: 'Soldado', rp: '', branch: '', bio: '' },
  { name: 'Kiyatsune', gameId: '216001', rank: 'Soldado', rp: '', branch: '', bio: '' },
  { name: 'djena_nord_gt', gameId: '187663', rank: 'Soldado', rp: '', branch: '', bio: '' },
  { name: 'tao.torres', gameId: '', rank: 'Soldado', rp: '', branch: '', bio: '' },
  { name: 'nioxxx0572', gameId: '296891', rank: 'Soldado', rp: '', branch: '', bio: '' },
  { name: 'gabzerr22', gameId: '296742', rank: 'Soldado', rp: '', branch: '', bio: '' },
  { name: 'cheriedarlingg', gameId: '259621', rank: 'Soldado', rp: '', branch: '', bio: '' },
  { name: 'viriah', gameId: '163161', rank: 'Soldado', rp: '', branch: '', bio: '' },
  { name: 'msant4naa', gameId: '109697', rank: 'Soldado', rp: '', branch: '', bio: '' },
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
