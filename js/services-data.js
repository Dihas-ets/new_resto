/* =========================================================
   SERVICES DE LA BRAISE — données partagées
   (utilisées par la page d'accueil ET par les pages /services/)
   👉 Pour ajouter un service : copie un bloc, change le "slug",
      puis duplique un fichier dans /services/ avec ce slug.
   ========================================================= */
const SERVICES = [
{
  slug:"brunch", e:"🥞", label:"Sam & Dim", n:"Brunch du week-end", from:"Dès 8 500 F",
  short:"Viennoiseries, œufs à la braise, jus pressés et douceurs, en terrasse.",
  img:"photo-1504754524776-8f4f37790ca0", hero:"photo-1533089860892-a7c6f0a88666",
  tagline:"Le rendez-vous gourmand des week-ends ensoleillés.",
  intro:"Chaque samedi et dimanche, la terrasse de La Braise se transforme en brunch généreux : sucré, salé, fait maison et servi à volonté. Un moment parfait entre amis ou en famille, au calme.",
  hours:"Sam & Dim · 9h – 14h", guests:"Nombre de personnes",
  stats:[[300,"brunchs servis / mois"],[40,"recettes maison"],[4.9,"note moyenne"]],
  features:[["🥐","Viennoiseries du four","Croissants, pains au chocolat et brioches cuits le matin même."],["🍳","Œufs à la braise","Brouillés, pochés ou en omelette, saisis au feu de bois."],["🥭","Fruits & jus pressés","Ananas, mangue, bissap et gingembre frais."],["🥞","Pancakes & crêpes","Sirop d'érable, chocolat, caramel beurre salé."],["☕","Boissons chaudes","Café, thé, chocolat chaud à volonté."],["👶","Coin enfants","Menu kids et animations le dimanche."]],
  formules:[["Brunch Classique","8 500 F","/ pers.",["Boissons chaudes à volonté","1 jus pressé","Buffet sucré & salé"]],["Brunch Gourmand","12 000 F","/ pers.",["Tout le Classique","Œufs à la braise au choix","Cocktail sans alcool","Dessert du chef"],1],["Brunch Kids","4 500 F","/ enfant",["Jusqu'à 10 ans","Pancakes & jus","Animation le dimanche"]]],
  gallery:["photo-1504754524776-8f4f37790ca0","photo-1533089860892-a7c6f0a88666","photo-1525351484163-7529414344d8","photo-1484723091739-30a097e8f929","photo-1551218808-94e220e084d2","photo-1600271886742-f049cd451bba"],
  faq:[["Faut-il réserver ?","Oui, c'est fortement conseillé : la terrasse est souvent complète dès 10h."],["Y a-t-il des options végétariennes ?","Bien sûr, plus de la moitié du buffet est végétarien."],["Peut-on privatiser le brunch ?","Oui, à partir de 20 personnes. Contactez-nous pour un devis."]]
},
{
  slug:"traiteur", e:"🍽️", label:"Sur devis", n:"Service traiteur", from:"Dès 6 000 F / pers.",
  short:"Mariages, séminaires, baptêmes : nos chefs cuisinent pour vos invités.",
  img:"photo-1555244162-803834f70033", hero:"photo-1555244162-803834f70033",
  tagline:"Votre événement, notre cuisine au feu de bois.",
  intro:"De 20 à 1 000 invités, notre équipe traiteur conçoit un menu sur mesure, livre, installe et sert sur place. Grillades, plats africains, cocktails dînatoires : tout est préparé le jour même.",
  hours:"7j/7 · sur réservation", guests:"Nombre d'invités",
  stats:[[180,"événements / an"],[1000,"invités max"],[15,"ans d'expérience"]],
  features:[["📋","Menu sur mesure","Un chef vous accompagne pour composer votre menu."],["🔥","Grill sur place","Barbecue et braise installés directement chez vous."],["🧑‍🍳","Personnel de service","Serveurs, maîtres d'hôtel et chefs en tenue."],["🍷","Bar & boissons","Cocktails, jus maison, bar à vins en option."],["🪑","Matériel inclus","Vaisselle, nappes, réchauds et décoration."],["🚚","Livraison & installation","Ponctualité garantie, partout au Bénin."]],
  formules:[["Cocktail dînatoire","6 000 F","/ pers.",["12 bouchées salées","4 mignardises","Jus maison"]],["Repas complet","12 000 F","/ pers.",["Entrée, plat, dessert","Grill sur place","Service à table"],1],["Prestige","20 000 F","/ pers.",["Menu gastronomique","Bar à cocktails","Décoration florale","Maître d'hôtel dédié"]]],
  gallery:["photo-1555244162-803834f70033","photo-1414235077428-338989a2e8c0","photo-1519225421980-715cb0215aed","photo-1529692236671-f1f6cf9683ba","photo-1546833999-b9f581a1996d","photo-1514362545857-3bc16c4c7d1b"],
  faq:[["Combien de temps à l'avance réserver ?","Idéalement 3 semaines, minimum 7 jours pour les petits événements."],["Faites-vous des dégustations ?","Oui, une dégustation est offerte à partir de 100 invités."],["Comment se passe le paiement ?","40 % d'acompte à la réservation, le solde le jour de l'événement."]]
},
{
  slug:"buffet", e:"🥘", label:"Mer & Ven soir", n:"Buffet à volonté", from:"10 000 F / pers.",
  short:"Plus de 30 plats chauds, grillades minute et desserts, à volonté.",
  img:"photo-1504674900247-0877df9cc836", hero:"photo-1504674900247-0877df9cc836",
  tagline:"Servez-vous autant que vous voulez.",
  intro:"Deux soirs par semaine, La Braise ouvre son grand buffet : spécialités africaines, grillades minute, salades fraîches et desserts maison. Idéal pour les familles et les groupes.",
  hours:"Mer & Ven · 19h – 23h", guests:"Nombre de personnes",
  stats:[[30,"plats différents"],[120,"couverts / soir"],[4.8,"note moyenne"]],
  features:[["🍗","Grillades minute","Poulet, poisson, brochettes cuits devant vous."],["🍲","Cuisine africaine","Sauce graine, amiwo, riz jollof, attiéké…"],["🥗","Bar à salades","Crudités et salades composées du marché."],["🍰","Desserts maison","Gâteaux, fruits frais, crèmes et glaces."],["🎶","Ambiance live","Musique live chaque vendredi soir."],["👨‍👩‍👧","Tarif famille","Gratuit pour les moins de 5 ans."]],
  formules:[["Buffet Adulte","10 000 F","/ pers.",["Accès illimité","1 boisson maison","Dessert à volonté"]],["Buffet + Boissons","13 500 F","/ pers.",["Buffet illimité","Boissons à volonté","Café gourmand"],1],["Buffet Enfant","5 000 F","/ enfant",["De 5 à 12 ans","Jus à volonté","Glace offerte"]]],
  gallery:["photo-1504674900247-0877df9cc836","photo-1529692236671-f1f6cf9683ba","photo-1604329760661-e71dc83f8f26","photo-1519708227418-c8fd9a32b7a2","photo-1606313564200-e75d5e30476c","photo-1555396273-367ea4eb4db5"],
  faq:[["Y a-t-il une limite de temps ?","Le buffet est ouvert de 19h à 23h, sans limite par table."],["Puis-je réserver pour un groupe ?","Oui, jusqu'à 60 personnes, avec un espace réservé."],["Le buffet change-t-il ?","Oui, la carte du buffet change chaque semaine."]]
},
{
  slug:"livraison", e:"🛵", label:"7j/7", n:"Livraison à domicile", from:"Offerte dès 15 000 F",
  short:"Vos plats préférés livrés chauds en 30 min, partout à Cotonou.",
  img:"photo-1526367790999-0150786686a2", hero:"photo-1526367790999-0150786686a2",
  tagline:"Chaud, rapide, jusqu'à votre porte.",
  intro:"Nos 45 livreurs à moto sillonnent Cotonou et Calavi tous les jours. Commandez en 2 clics sur le site ou sur WhatsApp, payez à la livraison ou par Mobile Money.",
  hours:"7j/7 · 11h – 23h", guests:"Nombre de repas", ctaLink:"../index.html#menu", ctaLabel:"Commander maintenant",
  stats:[[30,"min en moyenne"],[45,"livreurs actifs"],[98,"% livrés à l'heure"]],
  features:[["⚡","Livraison express","25 à 35 minutes en moyenne selon le quartier."],["🔥","Sacs isothermes","Vos plats arrivent chauds et croustillants."],["📍","Suivi en direct","Le livreur vous appelle à son arrivée."],["💳","Paiement facile","Espèces, MTN MoMo ou Moov Money."],["🏢","Livraison bureau","Commandes groupées pour vos équipes."],["🎁","Offerte dès 15 000 F","Livraison gratuite à partir de 15 000 F."]],
  formules:[["Standard","1 000 F","/ commande",["Cotonou centre","25–35 min","Offerte dès 15 000 F"]],["Bureau","Offerte","dès 5 repas",["Commande groupée","Créneau garanti","Facture entreprise"],1],["Calavi & environs","1 500 F","/ commande",["Calavi, Godomey","35–45 min","Offerte dès 20 000 F"]]],
  gallery:["photo-1598103442097-8b74394b95c6","photo-1568901346375-23c9450c58cd","photo-1574071318508-1cdbab80d002","photo-1519708227418-c8fd9a32b7a2","photo-1573080496219-bb080dd4f877","photo-1600271886742-f049cd451bba"],
  faq:[["Quelles zones livrez-vous ?","Cotonou, Calavi, Godomey et Abomey-Calavi. Vérifiez votre quartier sur la page d'accueil."],["Puis-je programmer une livraison ?","Oui, indiquez l'heure souhaitée dans votre message WhatsApp."],["Que faire si ma commande est en retard ?","Contactez-nous : au-delà de 45 min, la livraison vous est offerte."]]
},
{
  slug:"piscine", e:"🏊", label:"Day pass", n:"Piscine & Day pass", from:"Dès 5 000 F",
  short:"Transats, piscine, cocktails et grillades au bord de l'eau.",
  img:"photo-1576013551627-0cc20b96c2a7", hero:"photo-1571896349842-33c89424de2d",
  tagline:"Une journée de vacances, à deux pas de chez vous.",
  intro:"Profitez de notre piscine extérieure, de ses transats et de son bar à cocktails. Le day pass vous donne accès à la piscine toute la journée, avec une carte snacking servie au bord de l'eau.",
  hours:"Mar – Dim · 10h – 19h", guests:"Nombre de personnes",
  stats:[[25,"transats"],[12,"cabanas privées"],[4.9,"note moyenne"]],
  features:[["🏖️","Transats & parasols","Installés au bord de l'eau, serviettes fournies."],["🍹","Bar à cocktails","Cocktails frais, smoothies et jus pressés."],["🍔","Snacking au bord","Burgers, grillades et salades servis au transat."],["🛖","Cabanas privées","Espace ombragé pour 4 à 6 personnes."],["🛟","Surveillance","Maître-nageur présent toute la journée."],["🎂","Pool party","Privatisation pour anniversaires et afterworks."]],
  formules:[["Day pass","5 000 F","/ pers.",["Accès piscine 10h–19h","Transat & serviette","1 jus de bienvenue"]],["Day pass + Déjeuner","10 000 F","/ pers.",["Accès piscine","Plat + dessert","Cocktail sans alcool"],1],["Cabana privée","40 000 F","/ 6 pers.",["Cabana ombragée","Plateau de grillades","Bouteille de jus maison"]]],
  gallery:["photo-1576013551627-0cc20b96c2a7","photo-1571896349842-33c89424de2d","photo-1514362545857-3bc16c4c7d1b","photo-1544025162-d76694265947","photo-1600271886742-f049cd451bba","photo-1568901346375-23c9450c58cd"],
  faq:[["Les enfants sont-ils acceptés ?","Oui, accompagnés d'un adulte. Day pass enfant à 3 000 F."],["Peut-on apporter sa nourriture ?","Non, mais notre carte snacking est servie directement au transat."],["Faut-il réserver ?","Conseillé le week-end, obligatoire pour les cabanas."]]
},
{
  slug:"evenements", e:"🎉", label:"Privatisation", n:"Anniversaires & événements", from:"Sur devis",
  short:"Anniversaires, afterworks, demandes en mariage : on s'occupe de tout.",
  img:"photo-1530103862676-de8c9debad1d", hero:"photo-1519225421980-715cb0215aed",
  tagline:"Vos plus beaux moments méritent le meilleur cadre.",
  intro:"Privatisez une salle, la terrasse ou la piscine pour vos célébrations. Décoration, gâteau personnalisé, DJ, photographe : notre équipe organise votre événement de A à Z.",
  hours:"7j/7 · sur réservation", guests:"Nombre d'invités",
  stats:[[3,"espaces privatisables"],[150,"invités max"],[250,"fêtes / an"]],
  features:[["🎂","Gâteau personnalisé","Créé par notre chef pâtissier selon vos envies."],["🎈","Décoration","Ballons, fleurs, lumières, thème sur mesure."],["🎧","DJ & sono","Playlist personnalisée et matériel pro."],["📸","Photographe","Souvenirs immortalisés, photos livrées en 48h."],["🍾","Menu festif","Cocktail, buffet ou repas assis au choix."],["🗝️","Espace privé","Salle, terrasse ou piscine rien que pour vous."]],
  formules:[["Anniversaire","7 500 F","/ pers.",["Dès 10 personnes","Décoration incluse","Gâteau offert"]],["Afterwork","9 000 F","/ pers.",["Bar à cocktails","Plateaux de grillades","DJ 3 heures"],1],["Soirée privée","Sur devis","",["Privatisation totale","Menu sur mesure","Photographe & DJ"]]],
  gallery:["photo-1530103862676-de8c9debad1d","photo-1519225421980-715cb0215aed","photo-1414235077428-338989a2e8c0","photo-1606313564200-e75d5e30476c","photo-1514362545857-3bc16c4c7d1b","photo-1517248135467-4c7edcad34c4"],
  faq:[["Combien de temps à l'avance réserver ?","2 semaines minimum, 1 mois pour les grands événements."],["Peut-on apporter notre propre gâteau ?","Oui, sans supplément."],["Proposez-vous des demandes en mariage ?","Oui ! Mise en scène secrète, fleurs et photographe inclus sur demande."]]
}
];
