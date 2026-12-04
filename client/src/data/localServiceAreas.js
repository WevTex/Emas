export const localAreaGroups = {
  centre: 'Centre de Casablanca',
  ouest: 'Ouest et littoral de Casablanca',
  sud: 'Sud de Casablanca',
  est: 'Est de Casablanca',
  littoral: 'Communes du littoral',
  peripherie: 'Communes autour de Casablanca'
};

// Practical things to check at the address, since access and use vary by property.
export const localAreas = [
  ['maroc', 'Maroc', 'pays', 'national', 'Indiquez la ville, la commune et l’adresse de chaque site. Si les interventions concernent plusieurs villes, ajoutez les dates souhaitées et un contact sur place par adresse pour établir le planning et confirmer les déplacements.', 'logements, établissements et sites professionnels'],
  ['casablanca', 'Casablanca', 'ville', 'mixed', 'Pour plusieurs adresses à Casablanca, indiquez l’ordre des interventions et les horaires d’accès à chaque site. Pour une seule adresse, précisez le quartier et l’entrée à utiliser.', 'logements et locaux professionnels'],
  ['maarif', 'Maârif', 'centre', 'retail', 'Si votre immeuble a une entrée sur avenue et une autre côté résidence, précisez laquelle mène aux surfaces à nettoyer. Pour un commerce, indiquez l’heure de réception des livraisons.', 'appartements, vitrines et bureaux'],
  ['racine', 'Racine', 'centre', 'residential', 'Précisez l’étage, la présence d’un ascenseur et les surfaces fragiles à protéger dans l’appartement. Pour accéder à un balcon filant, indiquez depuis quelles pièces il est accessible.', 'appartements et balcons'],
  ['gauthier', 'Gauthier', 'centre', 'retail', 'Distinguez les accès à la salle, à la réserve et aux parties communes. Dans un café ou un restaurant, signalez le créneau entre le service et la remise en place du mobilier.', 'cafés, restaurants et appartements'],
  ['centre-ville', 'Centre-ville de Casablanca', 'centre', 'retail', 'Si le local donne sur plusieurs rues, indiquez où l’équipe peut s’arrêter pour décharger. Précisez si les niveaux en mezzanine font partie de la prestation.', 'commerces, mezzanines et bureaux'],
  ['palmier', 'Palmier', 'centre', 'residential', 'Pour un appartement, signalez la présence d’un balcon sur cour, d’une loggia ou d’une pièce difficile d’accès. Indiquez où l’équipe peut vous retrouver pour récupérer les clés.', 'appartements et loggias'],
  ['val-fleuri', 'Val Fleuri', 'centre', 'residential', 'Si des bureaux et des logements partagent le même hall, précisez les espaces privatifs et les zones communes qui figurent dans votre demande.', 'résidences et petits bureaux'],
  ['anfa', 'Anfa', 'ouest', 'residential', 'Pour une villa avec plusieurs niveaux, précisez les surfaces du rez-de-chaussée et celles de l’étage. Comptez à part les annexes qui ne communiquent pas avec la maison.', 'villas, annexes et résidences'],
  ['ain-diab', 'Aïn Diab', 'ouest', 'coastal', 'Pour un bien exposé aux embruns, signalez les dépôts visibles et les surfaces extérieures concernées. Si la terrasse reste utilisée, indiquez quand elle peut être libérée.', 'terrasses, villas et espaces exposés aux embruns'],
  ['bourgogne', 'Bourgogne', 'ouest', 'mixed', 'Si l’adresse se trouve dans un immeuble avec des boutiques au rez-de-chaussée, précisez si le chantier concerne leur devanture, le hall ou un logement.', 'résidences et commerces de quartier'],
  ['casa-anfa', 'Casa Anfa', 'ouest', 'office', 'Indiquez le nom du bâtiment, le numéro d’entrée et l’étage. Si l’accès au site se fait par un parking privé, transmettez les modalités à l’avance.', 'immeubles neufs, résidences et bureaux'],
  ['cfc', 'Casa Finance City (CFC)', 'ouest', 'office', 'Dans une tour avec contrôle d’accès, précisez les délais d’enregistrement des intervenants et la disponibilité du monte-charge. Détaillez les étages ou plateaux concernés.', 'tours, open spaces et espaces d’accueil'],
  ['marina-casablanca', 'Marina de Casablanca', 'ouest', 'coastal', 'Précisez le bâtiment et le point d’accès, surtout si la promenade et le parking desservent des entrées différentes. Indiquez les surfaces côté mer et celles côté intérieur.', 'immeubles, terrasses et locaux en front de mer'],
  ['hay-hassani', 'Hay Hassani', 'sud', 'mixed', 'Indiquez le numéro du bloc ou de l’immeuble et si l’accès au site se fait depuis une voie principale ou une cour intérieure. Pour des surfaces partagées, désignez un contact sur place.', 'logements, copropriétés et commerces'],
  ['oulfa', 'Oulfa', 'sud', 'residential', 'Si la remise des clés et l’intervention ont lieu à des horaires différents, donnez les coordonnées de la personne qui ouvre. Signalez si l’eau et l’électricité sont actives dans le logement.', 'appartements occupés ou vacants'],
  ['oasis', 'Oasis', 'sud', 'mixed', 'Pour un site avec jardin, cour ou passage latéral, indiquez si ces accès sont assez larges pour le matériel. Détaillez les surfaces extérieures séparément.', 'villas, résidences et bureaux'],
  ['californie', 'Californie', 'sud', 'residential', 'Pour une villa avec garage, sous-sol ou dépendance, précisez les zones à inclure. Mentionnez à l’avance les pièces avec du mobilier lourd ou fragile.', 'villas, garages et sous-sols'],
  ['ain-chock', 'Aïn Chock', 'sud', 'mixed', 'Pour un bâtiment occupé, indiquez les heures de circulation dans les couloirs et les escaliers. Précisez s’il faut procéder par étage pour maintenir l’accès.', 'logements et bâtiments occupés'],
  ['sidi-maarouf', 'Sidi Maârouf', 'sud', 'office', 'Pour un site d’entreprise, différenciez l’entrée visiteurs de celle du personnel et indiquez quand les espaces communs peuvent être dégagés. Identifiez les zones accessibles sur autorisation.', 'bureaux, centres d’appels et locaux professionnels'],
  ['technopark-casablanca', 'Technopark Casablanca', 'sud', 'office', 'Précisez le bloc, l’étage et les bureaux concernés. Pour un espace partagé, indiquez le contact d’accueil et les règles d’accès aux salles ou aux postes de travail.', 'bureaux et espaces de travail partagés'],
  ['belvedere', 'Belvédère', 'est', 'mixed', 'Si le local donne sur un boulevard, identifiez une entrée secondaire adaptée au chargement. Précisez s’il faut protéger les cheminements utilisés par les occupants.', 'appartements, commerces et halls'],
  ['roches-noires', 'Roches Noires', 'est', 'industrial', 'Distinguez les zones de stockage, les bureaux et les voies de passage. Si les livraisons continuent pendant le nettoyage, proposez un créneau compatible avec les mouvements de véhicules.', 'ateliers, dépôts et bureaux'],
  ['ain-sebaa', 'Aïn Sebaâ', 'est', 'industrial', 'Pour une usine ou un dépôt, communiquez les règles d’accueil, le plan de circulation et les zones à baliser. Indiquez quelles parties du site restent en production.', 'usines, entrepôts et salles du personnel'],
  ['bernoussi', 'Sidi Bernoussi', 'est', 'industrial', 'Si le site comporte plusieurs hangars ou accès camion, indiquez la porte à utiliser et la surface à traiter par bâtiment. Pour une résidence, précisez le bloc et les niveaux concernés.', 'hangars, locaux d’activité et résidences'],
  ['sidi-othmane', 'Sidi Othmane', 'est', 'residential', 'Précisez le bâtiment, l’étage et si les escaliers permettent le passage du matériel. Pour une remise en état avant remise des clés, indiquez la date de l’état des lieux.', 'logements et petits locaux'],
  ['dar-bouazza', 'Dar Bouazza', 'littoral', 'coastal', 'Pour une adresse près du littoral, distinguez les surfaces exposées au sable et au sel. Si la résidence utilise un portail commun, donnez le nom de la résidence et le point de rendez-vous.', 'villas, résidences et terrasses du littoral'],
  ['mohammedia', 'Mohammedia', 'littoral', 'mixed', 'Précisez si l’adresse est en centre-ville, près du littoral ou dans une zone d’activité. Si plusieurs locaux sont concernés, identifiez l’adresse et le contact de chacun.', 'logements, commerces et sites d’activité'],
  ['mansouria', 'Mansouria', 'littoral', 'coastal', 'Pour une résidence de vacances, signalez si l’arrivée des occupants impose une heure de fin. Indiquez comment récupérer les clés si vous n’êtes pas sur place.', 'résidences de vacances et villas'],
  ['zenata', 'Zenata', 'littoral', 'mixed', 'Pour un bâtiment récemment livré, transmettez le nom du programme et un point GPS si la numérotation des voies est incomplète. Indiquez si les voies d’accès sont praticables.', 'programmes résidentiels et locaux récents'],
  ['bouskoura', 'Bouskoura', 'peripherie', 'residential', 'Pour une villa ou une résidence fermée, indiquez le lotissement, le portail et la possibilité de décharger sur place. Signalez les annexes ou terrasses éloignées du point d’eau.', 'villas, duplex et résidences fermées'],
  ['nouaceur', 'Nouaceur', 'peripherie', 'industrial', 'Pour un site proche des zones d’activité, indiquez le nom du parc et le numéro du lot. Vérifiez si les intervenants doivent être annoncés au poste de garde.', 'parcs d’activité, entrepôts et résidences'],
  ['benslimane', 'Benslimane', 'peripherie', 'residential', 'Pour une adresse hors du centre de Benslimane, joignez un point GPS et précisez l’état de la voie d’accès. Si un puits ou une citerne alimente le site, indiquez-le pour préparer l’intervention.', 'maisons, villas et propriétés en périphérie'],
  ['had-soualem', 'Had Soualem', 'peripherie', 'industrial', 'Précisez le quartier ou la zone d’activité, puis les dimensions utiles du local. Pour un site production-stockage, indiquez où les surfaces doivent être accessibles en continu.', 'locaux de production, dépôts et logements'],
  ['tit-mellil', 'Tit Mellil', 'peripherie', 'industrial', 'Pour un atelier ou une cour de chargement, indiquez la largeur du portail et si les véhicules doivent être déplacés. Donnez le point de rendez-vous si plusieurs entreprises partagent l’adresse.', 'ateliers, cours et bâtiments d’activité'],
  ['berrechid', 'Berrechid', 'peripherie', 'industrial', 'En zone industrielle, précisez le numéro du lot et si une intervention par zone est nécessaire. Pour un site en ville, indiquez l’espace disponible devant l’entrée.', 'sites industriels, commerces et logements'],
  ['settat', 'Settat', 'peripherie', 'mixed', 'Pour organiser le déplacement jusqu’à Settat, indiquez si le site est en ville ou en périphérie. Précisez la surface totale et si plusieurs bâtiments doivent être traités à la même date.', 'ensembles résidentiels et sites professionnels']
].map(([slug, name, group, setting, access, properties]) => ({ slug, name, group, setting, access, properties }));

export const localServicePath = (serviceSlug, areaSlug) => `/services/${serviceSlug}/${areaSlug}`;

const areaPhrases = {
  maroc: 'au Maroc',
  cfc: 'à Casa Finance City (CFC)',
  'centre-ville': 'au centre-ville de Casablanca',
  oasis: 'dans le quartier de l’Oasis',
  oulfa: 'dans le quartier d’Oulfa',
  'marina-casablanca': 'à la Marina de Casablanca',
  'technopark-casablanca': 'au Technopark Casablanca'
};

export const localAreaPhrase = (area) => areaPhrases[area.slug] ?? `à ${area.name}`;

export const serviceAreaGroups = [
  { label: 'Casablanca et Maroc', areas: localAreas.filter(({ group }) => group === 'ville' || group === 'pays') },
  ...Object.entries(localAreaGroups).map(([group, label]) => ({
    label,
    areas: localAreas.filter((area) => area.group === group)
  }))
];
