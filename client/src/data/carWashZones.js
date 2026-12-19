export const carWashProfiles = {
  coast: {
    sector: 'Littoral & résidences',
    modifier: 'Sable et sel',
    shortModifier: 'Sable',
    parking: 'Parking en résidence',
    intro: 'Après des trajets près du littoral, signalez le sable sous les tapis et le dépôt salin sur les seuils. L’équipe adapte le lavage extérieur et l’aspiration à l’exposition réelle du véhicule.',
    check: 'Retirez les accessoires de plage et indiquez si le véhicule peut stationner sur une place abritée. Les plastiques exposés au soleil sont examinés avant tout produit de soin.',
    process: 'Retirer le sable libre des moquettes et rails, puis choisir un lavage compatible avec les dépôts salins et les surfaces.',
    access: 'Précisez si la place donne sur une cour privée, un parking de résidence ou une voie commune, ainsi que les règles de récupération de l’eau.'
  },
  villa: {
    sector: 'Villas & résidentiel',
    modifier: 'Garage et cour',
    shortModifier: 'Garage',
    parking: 'Garage ou cour de villa',
    intro: 'Dans une cour ou un garage de villa, un passage peut être organisé pour une citadine ou un SUV familial. Pour plusieurs véhicules, notez les priorités et le temps pendant lequel chacun peut rester disponible.',
    check: 'Libérez les portes et le coffre. Retirez les sièges enfants amovibles selon leur notice et indiquez les zones avec poils, taches ou odeurs.',
    process: 'Planifier l’ordre des véhicules, traiter les textiles compatibles et contrôler les points convenus séparément pour chaque voiture.',
    access: 'Indiquez la largeur du portail et l’espace libre de part et d’autre de la voiture. Pour un garage fermé, confirmez aussi la ventilation.'
  },
  urban: {
    sector: 'Centre & urbain',
    modifier: 'Intérieur et parking',
    shortModifier: 'Parking',
    parking: 'Parking urbain ou sous-sol autorisé',
    intro: 'Pour une citadine ou une berline en immeuble, le lavage auto à domicile dépend des règles du syndic et de l’espace disponible autour du véhicule. Un nettoyage intérieur à faible consommation d’eau peut être étudié lorsque le parking autorise le travail sans ruissellement.',
    check: 'Confirmez l’accord de la résidence et le numéro de place. Signalez les horaires d’accès et trouvez, si nécessaire, un emplacement privé autorisé en surface.',
    process: 'Protéger les abords et retenir une méthode adaptée au parking. L’extérieur est reporté ou déplacé si les règles ou l’évacuation de l’eau l’exigent.',
    access: 'Indiquez la hauteur de la rampe, la ventilation du sous-sol et l’espace pour ouvrir les portes sans gêner la circulation.'
  },
  business: {
    sector: 'Pro & industriel',
    modifier: 'Bureaux et flotte',
    shortModifier: 'Flotte',
    parking: 'Parking d’entreprise autorisé',
    intro: 'Sur un parking d’entreprise, organisez le nettoyage des véhicules de collaborateurs ou des utilitaires par créneaux. Pour une flotte, EMAS étudie la fréquence et l’ordre de passage sur demande avec le responsable du site.',
    check: 'Préparez une liste par immatriculation ou numéro de parc. Identifiez les véhicules prioritaires, la remise des clés et les horaires de livraison à préserver.',
    process: 'Traiter les véhicules disponibles par groupe, avec un ordre de passage convenu pour limiter le temps d’immobilisation.',
    access: 'Demandez l’autorisation du responsable du parking et communiquez les zones de circulation à maintenir libres pendant le passage.'
  },
  residential: {
    sector: 'Périphérie & quartiers résidentiels',
    modifier: 'Habitacle et sièges',
    shortModifier: 'Habitacle',
    parking: 'Place privée près du domicile',
    intro: 'Avant un voyage familial, un événement ou une revente, choisissez les surfaces à traiter dans l’habitacle. Le créneau est établi d’après l’état du véhicule et l’heure à laquelle il doit être repris.',
    check: 'Videz les rangements et le coffre, photographiez les taches et signalez les zones fragiles. Proposez un créneau en soirée ou le week-end lorsque le site le permet.',
    process: 'Aspirer l’habitacle, examiner les taches et convenir du traitement des sièges et du coffre selon le revêtement.',
    access: 'Indiquez une place privée où les portes peuvent rester ouvertes sans empiéter sur le passage ni sur une sortie de garage.'
  }
};

// Profiles describe planning scenarios, not assumptions about a particular address.
export const carWashZones = {
  maroc: ['residential', 'Pour une demande hors Casablanca, envoyez la commune, l’adresse et le nombre de véhicules. L’équipe confirme le déplacement avant toute réservation.'],
  casablanca: ['urban', 'Pour plusieurs véhicules répartis dans Casablanca, fournissez une adresse et un contact par parking afin de planifier les déplacements.'],
  maarif: ['urban', 'Si le garage a un accès distinct de la rue principale, indiquez au prestataire la rampe utile et les heures où les portières peuvent rester ouvertes.'],
  racine: ['urban', 'Dans une résidence avec places rapprochées, vérifiez l’espace côté conducteur et côté coffre avant de retenir un pressing auto.'],
  gauthier: ['urban', 'Lorsqu’un parking est partagé avec un commerce, convenez avec le gestionnaire d’un créneau en dehors des livraisons.'],
  'centre-ville': ['business', 'Pour un véhicule stationné près d’un local professionnel, identifiez le portail du parking et évitez les créneaux de livraison du commerce.'],
  palmier: ['urban', 'Pour une place sur cour, indiquez l’entrée, les horaires du gardien et le passage qui doit rester libre pour les résidents.'],
  'val-fleuri': ['urban', 'Dans un immeuble qui mêle bureaux et logements, précisez si la place dépend du syndic ou du gestionnaire des bureaux.'],
  anfa: ['villa', 'Pour un garage attenant à une villa, vérifiez la longueur disponible derrière le véhicule avant de demander le nettoyage du coffre.'],
  'ain-diab': ['coast', 'Après un trajet côté corniche, montrez les bas de caisse exposés et le sable sous les tapis arrière, surtout si la voiture stationne près de la mer.'],
  bourgogne: ['urban', 'Si le véhicule stationne dans un garage de résidence avec commerces au rez-de-chaussée, précisez le créneau où la rampe est la moins utilisée.'],
  'casa-anfa': ['business', 'Transmettez le nom du bâtiment, le niveau et l’aire de stationnement, notamment si le parking visiteurs ne donne pas accès aux places privées.'],
  cfc: ['business', 'Pour une tour avec enregistrement préalable, indiquez le délai de demande de badge et le contact du parking avant le passage.'],
  'marina-casablanca': ['coast', 'Indiquez l’entrée du parking côté résidence et séparez les dépôts salins sur les vitres des traces à traiter dans le coffre.'],
  'hay-hassani': ['residential', 'Si plusieurs blocs utilisent la même cour, précisez le bloc et l’emplacement autorisé pour éviter de gêner la circulation entre les bâtiments.'],
  oulfa: ['residential', 'Si la personne qui remet les clés n’est pas présente au retour, fixez un point de rendez-vous et un contact pour la restitution.'],
  oasis: ['villa', 'Pour une cour accessible par un passage latéral, vérifiez la largeur utile pour transporter le matériel et ouvrir le hayon.'],
  californie: ['villa', 'Précisez si les véhicules sont dans un garage ventilé ou dans une cour, et si les deux places peuvent être libérées en même temps.'],
  'ain-chock': ['residential', 'Pour un nettoyage avant un trajet en famille, communiquez l’heure de départ et les sièges qui doivent être secs en priorité.'],
  'sidi-maarouf': ['business', 'Sur un site de bureaux, distinguez l’entrée du personnel et celle des visiteurs. Fixez avec le responsable un ordre de passage pour les voitures présentes ce jour-là.'],
  'technopark-casablanca': ['business', 'Pour un parking partagé entre entreprises, indiquez le bloc, le point d’accueil et l’accord du gestionnaire pour les véhicules concernés.'],
  belvedere: ['business', 'Si le bâtiment se trouve sur un boulevard fréquenté, repérez l’entrée secondaire qui donne sur la place privée et communiquez son horaire d’ouverture.'],
  'roches-noires': ['business', 'Pour un utilitaire de livraison, précisez le moment de retour au dépôt et retirez les marchandises avant le nettoyage de la cabine.'],
  'ain-sebaa': ['business', 'Indiquez le poste de garde, la zone où les utilitaires peuvent rester stationnés et les voies où la manutention doit continuer.'],
  bernoussi: ['residential', 'Pour un véhicule familial ou un utilitaire stationné près d’un dépôt, donnez le portail précis et un créneau hors manœuvres de chargement.'],
  'sidi-othmane': ['residential', 'Dans une résidence occupée, précisez si une place privée peut être dégagée en fin de journée et qui assurera la remise des clés.'],
  'dar-bouazza': ['coast', 'Pour une résidence fermée, indiquez le portail et le contact d’accueil. Signalez le sable dans les rails, la moquette du coffre et les tapis après les sorties de plage.'],
  mohammedia: ['coast', 'Précisez si la voiture se trouve en centre-ville, près de la plage ou en zone d’activité. L’adresse et l’exposition déterminent le repérage du parking et des dépôts.'],
  mansouria: ['coast', 'Si la voiture appartient à une résidence de vacances, indiquez l’heure d’arrivée des occupants et réservez un accès au parking avant le passage.'],
  zenata: ['residential', 'Pour un programme récent, ajoutez un point GPS et l’accès praticable au parking. Signalez les poussières de chantier dans les joints ou le coffre.'],
  bouskoura: ['villa', 'Pour une villa en lotissement, donnez le nom du portail et listez les SUV ou citadines à traiter. Séparez les voitures qui doivent repartir plus tôt.'],
  nouaceur: ['business', 'Indiquez le nom du parc d’activité et le lot où les véhicules sont stationnés, avec le délai d’annonce au poste de garde.'],
  benslimane: ['villa', 'Hors du centre, envoyez le point GPS et précisez les conditions de stationnement dans la cour. Confirmez les ressources disponibles sur place.'],
  'had-soualem': ['business', 'Pour un véhicule de société devant un atelier, confirmez la disponibilité de la place après les livraisons et les équipements qui restent dans la cabine.'],
  'tit-mellil': ['business', 'Dans une cour partagée, indiquez la porte d’accès et les heures où les utilitaires peuvent être nettoyés sans bloquer les mouvements du site.'],
  berrechid: ['business', 'Pour un lot industriel, donnez la consigne d’accueil et prévoyez un créneau par véhicule. Pour un particulier, précisez l’accès privé du domicile.'],
  settat: ['residential', 'Indiquez si le rendez-vous concerne une adresse en ville ou plusieurs voitures en périphérie. L’équipe confirme d’abord le déplacement et l’heure de restitution.']
};
