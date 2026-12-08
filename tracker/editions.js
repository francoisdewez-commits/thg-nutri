// Calendriers des éditions Nutrition 102. Embarqué dans l'app : aucun appel réseau.
// Pour une nouvelle édition : copier le bloc, changer le code, la date de début (un lundi) et les semaines.
// vacances: true = pas de bilan attendu, la semaine ne compte pas dans la régularité.
self.THG_EDITIONS = {
 'N102-E1': {
  nom: 'Nutrition 102 · 1re édition',
  coach: 'Julie',
  rdv: 'lundi 20h au studio',
  debut: '2027-01-11',
  // À VALIDER : défis repris de la feuille de progression ; semaines 1, 5, 7, 8, 9, 11 et 12 proposées.
  // contenu / type / date : lignes de « Ma feuille de progression » (spec du 08/12 ; à vérifier contre le doc « programme semaine par semaine »).
  // type : 'atelier' (rendez-vous au studio, ligne mise en avant), 'defi' ou 'video' (semaine à la maison). date : si le rendez-vous n'est pas le lundi.
  // defi : texte du défi suivi chaque jour et dans le bilan (semaines 1, 5, 7, 8, 9, 11, 12 : proposition à valider).
  semaines: [
   { type: 'atelier', contenu: 'Atelier 1 · Comprendre son corps', theme: 'Atelier 1 · Comprendre son corps', defi: "M'arrêter vers 80 % de satiété" },
   { type: 'defi', contenu: 'Défi : manger lentement', theme: 'Point d\'étape', defi: 'Manger lentement, au moins un repas par jour' },
   { type: 'atelier', contenu: 'Atelier 2 · Protéines et portions', theme: 'Atelier 2 · Protéines et portions', defi: '1 à 2 paumes de protéines à chaque repas' },
   { type: 'defi', contenu: 'Défi : repas à heures fixes', theme: 'Point d\'étape', defi: 'Prendre mes repas à heures fixes' },
   { type: 'atelier', contenu: 'Atelier 3 · L\'assiette complète', theme: 'Atelier 3 · L\'assiette complète', defi: 'Un poing de légumes à chaque repas' },
   { type: 'defi', contenu: 'Défi : un cran mieux', theme: 'Point d\'étape', defi: 'Un cran mieux : améliorer un repas d\'un cran' },
   { type: 'video', contenu: 'Vidéo vacances 1 · manger dehors', theme: 'Vidéo vacances 1 · Manger dehors', defi: 'Garder le cap en mangeant dehors', vacances: true },
   { type: 'video', contenu: 'Vidéo vacances 2 · la routine saute', theme: 'Vidéo vacances 2 · La routine saute', defi: 'Garder une routine quand le quotidien saute', vacances: true },
   { type: 'atelier', contenu: 'Atelier 4 · S\'organiser', theme: 'Atelier 4 · S\'organiser', defi: 'Préparer 2 repas à l\'avance' },
   { type: 'defi', contenu: 'Défi : l\'environnement', theme: 'Point d\'étape', defi: 'Rendre mon environnement plus aidant' },
   { type: 'atelier', contenu: 'Atelier 5 · Sommeil et récupération', theme: 'Atelier 5 · Sommeil et récupération', defi: 'Me coucher à heure régulière' },
   { type: 'atelier', contenu: 'Atelier 6 · Clôture (jeudi)', theme: 'Atelier 6 · Clôture', defi: 'Choisir les habitudes que je garde', date: '2027-04-01' }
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
self.THG_EDITIONS['N102-TEST']=Object.assign({},self.THG_EDITIONS['N102-E1'],{nom:'Nutrition 102 · édition test',debut:'2026-10-05',semaines:self.THG_EDITIONS['N102-E1'].semaines.map((w,i)=>i===11?Object.assign({},w,{date:'2026-12-24'}):w)});
