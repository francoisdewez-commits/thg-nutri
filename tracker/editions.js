// Calendriers des éditions Nutrition 102. Embarqué dans l'app : aucun appel réseau.
// Pour une nouvelle édition : copier le bloc, changer le code, la date de début (un lundi) et les semaines.
// vacances: true = pas de bilan attendu, la semaine ne compte pas dans la régularité.
self.THG_EDITIONS = {
 'N102-E1': {
  nom: 'Nutrition 102 · 1re édition',
  coach: 'Julie',
  debut: '2027-01-11',
  // À VALIDER : défis repris de la feuille de progression ; semaines 1, 5, 7, 8, 9, 11 et 12 proposées.
  semaines: [
   { theme: 'Atelier 1 · Comprendre son corps', defi: "M'arrêter vers 80 % de satiété" },
   { theme: 'Point d\'étape', defi: 'Manger lentement, au moins un repas par jour' },
   { theme: 'Atelier 2 · Protéines et portions', defi: '1 à 2 paumes de protéines à chaque repas' },
   { theme: 'Point d\'étape', defi: 'Prendre mes repas à heures fixes' },
   { theme: 'Atelier 3 · L\'assiette complète', defi: 'Un poing de légumes à chaque repas' },
   { theme: 'Point d\'étape', defi: 'Un cran mieux : améliorer un repas d\'un cran' },
   { theme: 'Vidéo vacances 1 · Manger dehors', defi: 'Garder le cap en mangeant dehors', vacances: true },
   { theme: 'Vidéo vacances 2 · La routine saute', defi: 'Garder une routine quand le quotidien saute', vacances: true },
   { theme: 'Atelier 4 · S\'organiser', defi: 'Préparer 2 repas à l\'avance' },
   { theme: 'Point d\'étape', defi: 'Rendre mon environnement plus aidant' },
   { theme: 'Atelier 5 · Sommeil et récupération', defi: 'Me coucher à heure régulière' },
   { theme: 'Atelier 6 · Clôture (jeudi 1er avril)', defi: 'Choisir les habitudes que je garde' }
  ],
  habitudes: [
   { id: 'h1', libelle: 'Manger lentement' },
   { id: 'h2', libelle: "M'arrêter vers 80 %" },
   { id: 'h3', libelle: 'Protéines à chaque repas' },
   { id: 'h4', libelle: 'Repas à heures fixes' },
   { id: 'h5', libelle: 'Légumes à chaque repas' },
   { id: 'h6', libelle: 'Un cran mieux' },
   { id: 'h7', libelle: 'Garder le cap en vacances' },
   { id: 'h8', libelle: 'Préparer mes repas' },
   { id: 'h9', libelle: 'Un environnement qui aide' },
   { id: 'h10', libelle: 'Bien dormir' }
  ]
 }
};

// Édition de démonstration (données fictives) : sert à tester le tableau coach. À supprimer avant la vraie édition si on veut.
self.THG_EDITIONS['N102-TEST']=Object.assign({},self.THG_EDITIONS['N102-E1'],{nom:'Nutrition 102 · édition test',debut:'2026-10-05'});
