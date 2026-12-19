// Illustrative scenarios. Add verified project records and approved photos before
// presenting any entry as work completed by EMAS.
export const chantiers = [
  {
    slug: 'nettoyage-fin-de-chantier-villa-bouskoura',
    zone: 'bouskoura',
    service: 'nettoyage-fin-de-chantier',
    title: 'Remise en état d’une villa neuve à Bouskoura',
    surface: '450 m²',
    duration: '2 jours',
    equipment: 'Aspirateur de chantier adapté aux poussières fines, monobrosse pour sols compatibles, raclettes et nettoyant neutre.',
    situation: 'La villa doit être remise au propriétaire après le retrait des protections. Du plâtre subsiste dans les rails des baies et de la poussière s’est déposée sur les plinthes, y compris à l’étage.',
    plan: 'Commencer une fois les travaux terminés et les gravats retirés. Dépoussiérer du haut vers le bas, tester le détachage sur les revêtements puis traiter les vitrages et les sols par niveau.',
    check: 'Inspecter sous lumière rasante les baies du séjour, les rails et les sanitaires avant la réception.',
    views: ['Rails et plinthes d’une villa avec résidus de chantier à Bouskoura', 'Dépoussiérage de haut en bas dans une villa neuve à Bouskoura', 'Baies et sol de villa à contrôler avant réception à Bouskoura']
  },
  {
    slug: 'nettoyage-facade-vitree-bureaux-sidi-maarouf',
    zone: 'sidi-maarouf',
    service: 'nettoyage-de-vitres',
    title: 'Lavage de la façade vitrée d’un immeuble à Sidi Maârouf',
    surface: '180 m² de vitrage',
    duration: '1 jour',
    equipment: 'Perche à eau pure si l’accès le permet, raclette professionnelle, microfibres et balisage.',
    situation: 'L’entrée de bureaux reste ouverte aux salariés alors que la façade porte des traces de poussière et d’eau. Les panneaux fixes extérieurs et les cloisons intérieures demandent des accès différents.',
    plan: 'Faire reconnaître le pied de façade par l’équipe, établir les moyens d’accès avec le gestionnaire, puis traiter les travées libérées en préservant un passage piéton.',
    check: 'Faire le tour du rez-de-chaussée et des faces accessibles avec le responsable, puis noter les éléments dont l’accès doit être organisé séparément.',
    views: ['Traces d’eau sur les vitrages d’un immeuble de bureaux à Sidi Maârouf', 'Lavage d’une façade vitrée depuis une zone balisée à Sidi Maârouf', 'Façade vitrée et encadrements à vérifier à Sidi Maârouf']
  },
  {
    slug: 'cristallisation-marbre-appartement-maarif',
    zone: 'maarif',
    service: 'traitement-cristallisation-des-sols',
    title: 'Cristallisation du marbre d’un appartement au Maârif',
    surface: '68 m²',
    duration: '1 jour',
    equipment: 'Monobrosse, disques adaptés à la pierre, aspirateur à eau et produit de cristallisation compatible.',
    situation: 'Le marbre de l’entrée et du séjour a perdu sa brillance aux endroits de passage. Le mobilier a été déplacé, mais les seuils et les plinthes doivent être protégés.',
    plan: 'Identifier le matériau et sa finition, réaliser un essai dans un angle peu visible et faire confirmer le rendu avant le traitement par zones. Les rayures profondes sont relevées séparément.',
    check: 'Comparer les zones reprises et la finition convenue sous l’éclairage habituel du logement.',
    views: ['Marbre terni sur le passage d’un appartement au Maârif', 'Essai de traitement à la monobrosse dans un appartement au Maârif', 'Finition du marbre à examiner sous lumière naturelle au Maârif']
  },
  {
    slug: 'entretien-entrepot-ain-sebaa',
    zone: 'ain-sebaa',
    service: 'nettoyage-industriel',
    title: 'Nettoyage des allées d’un entrepôt à Aïn Sebaâ',
    surface: '720 m²',
    duration: '1 journée sur deux créneaux',
    equipment: 'Autolaveuse adaptée au dallage, aspirateur industriel, produit dégraissant compatible et balises.',
    situation: 'Le stockage et les quais restent utilisés. Les traces de roues se concentrent sur les allées principales, tandis que les abords du quai ne peuvent être libérés que plus tard.',
    plan: 'Découper le passage en secteurs avec le responsable sécurité. Traiter les allées libres en premier et isoler les sols humides jusqu’à la remise en circulation.',
    check: 'Vérifier le séchage et faire rouvrir chaque allée par le référent du site.',
    views: ['Marques de passage sur les allées d’un entrepôt à Aïn Sebaâ', 'Sol d’entrepôt traité par secteur à Aïn Sebaâ', 'Allée d’entrepôt à contrôler avant la reprise du trafic à Aïn Sebaâ']
  },
  {
    slug: 'grand-menage-villa-dar-bouazza',
    zone: 'dar-bouazza',
    service: 'grand-menage',
    title: 'Grand ménage d’une villa du littoral à Dar Bouazza',
    surface: '210 m²',
    duration: '1 jour',
    equipment: 'Aspirateur avec accessoires pour rails, microfibres, nettoyant neutre et raclette.',
    situation: 'La maison a été fermée entre deux occupations. Le sable s’est accumulé dans les seuils et les rails de la terrasse, tandis que la cuisine et les salles d’eau doivent être prêtes à l’arrivée.',
    plan: 'Séparer les poussières et le sable des opérations humides. Faire les seuils avant les sols intérieurs et définir les surfaces extérieures à traiter au créneau convenu.',
    check: 'Vérifier en priorité les rails, les sanitaires et les pièces à rendre le jour même.',
    views: ['Sable dans les rails d’une baie de villa à Dar Bouazza', 'Aspiration des seuils avant lavage du sol à Dar Bouazza', 'Séjour et baies de villa à contrôler avant l’arrivée des occupants à Dar Bouazza']
  },
  {
    slug: 'entretien-parties-communes-mohammedia',
    zone: 'mohammedia',
    service: 'nettoyage-parties-communes',
    title: 'Entretien des halls et paliers d’une résidence à Mohammedia',
    surface: '260 m²',
    duration: 'Une demi-journée pour un passage',
    equipment: 'Aspirateur compact, microfibres dédiées, nettoyant neutre et panneaux de signalisation.',
    situation: 'Deux halls donnent sur des rues distinctes et les occupants utilisent l’ascenseur en continu. Les sols d’entrée et les marches n’ont pas le même revêtement.',
    plan: 'Valider la liste des accès et commencer par le hall le moins fréquenté. Travailler par paliers pour maintenir une entrée dégagée et séparer le nettoyage des mains courantes du lavage des sols.',
    check: 'Faire confirmer au syndic les espaces inclus dans le passage et les horaires convenant à l’entretien régulier.',
    views: ['Hall de résidence et seuil d’entrée à Mohammedia', 'Balisage d’un palier pendant le nettoyage d’une résidence à Mohammedia', 'Hall et accès communs à vérifier avec le syndic à Mohammedia']
  },
  {
    slug: 'entretien-plateau-bureaux-cfc',
    zone: 'cfc',
    service: 'nettoyage-de-bureaux',
    title: 'Entretien d’un plateau de bureaux à Casa Finance City',
    surface: '320 m²',
    duration: '4 heures hors occupation',
    equipment: 'Aspirateur pour moquette, accessoires microfibres et produits adaptés aux sols et sanitaires.',
    situation: 'Le plateau associe des postes câblés au sol, des salles de réunion vitrées et une kitchenette. Certaines zones restent accessibles au personnel tard dans la journée.',
    plan: 'Préparer les badges et l’accès au monte-charge. Distinguer les postes qui restent occupés des espaces dégagés et coordonner le passage avec le responsable du plateau.',
    check: 'Contrôler les postes libérés, les salles et les circulations avant l’ouverture du lendemain.',
    views: ['Plateau de bureaux avec moquette à Casa Finance City', 'Entretien des circulations de bureaux à Casa Finance City', 'Salles et postes à contrôler après entretien à Casa Finance City']
  },
  {
    slug: 'nettoyage-canapes-cafe-gauthier',
    zone: 'gauthier',
    service: 'canapes-tapis-moquettes',
    title: 'Nettoyage des banquettes d’un café à Gauthier',
    surface: '12 places et 18 m² de tapis',
    duration: 'Une demi-journée, séchage à prévoir',
    equipment: 'Aspirateur textile, injecteur-extracteur si compatible, brosse souple et détachant adapté.',
    situation: 'Des taches de boisson marquent plusieurs sièges et les tapis de passage se sont chargés de poussière. Le café doit pouvoir rouvrir avec les sièges secs.',
    plan: 'Identifier les fibres, vérifier la tenue des couleurs sur une zone discrète et convenir du temps d’aération. Traiter d’abord les assises qui doivent être rendues en priorité.',
    check: 'Contrôler chaque tissu après séchage et signaler au responsable les traces qui subsistent.',
    views: ['Banquettes de café tachées dans le quartier Gauthier', 'Traitement d’une banquette textile de café à Gauthier', 'Assises et tapis à vérifier après séchage à Gauthier']
  },
  {
    slug: 'nettoyage-showroom-casablanca',
    zone: 'casablanca',
    service: 'nettoyage-de-commerces',
    title: 'Préparation d’un showroom avant ouverture à Casablanca',
    surface: '145 m²',
    duration: '5 heures avant la mise en rayon',
    equipment: 'Raclette pour vitrines, aspirateur compact, microfibres et produit compatible avec le revêtement.',
    situation: 'Les présentoirs sont en place, la vitrine porte des traces de pose et l’équipe de vente attend la remise du local avant les premières livraisons.',
    plan: 'Vérifier la compatibilité du produit avec les vitrages et les films. Organiser l’intervention par espace, en gardant l’accès livraison libre et les sols balisés jusqu’au séchage.',
    check: 'Inspecter la vitrine depuis la rue et confirmer que les trajets clients sont libres avant de remettre le local.',
    views: ['Vitrine et présentoirs d’un showroom avant ouverture à Casablanca', 'Préparation d’une vitrine commerciale à Casablanca', 'Entrée et surfaces de vente à contrôler avant ouverture à Casablanca']
  },
  {
    slug: 'poncage-cristallisation-marbre-villa-anfa',
    zone: 'anfa',
    service: 'traitement-cristallisation-des-sols',
    title: 'Ponçage et cristallisation de marbre dans une villa à Anfa',
    surface: '190 m²',
    duration: '2 jours',
    equipment: 'Monobrosse lourde, disques diamantés gradués, aspirateur à eau et poudre cristallisante compatible Crème Marfil.',
    situation: 'Les réceptions du rez-de-chaussée présentaient des micro-rayures et une perte de brillance au pied des baies vitrées.',
    plan: 'Protection des boiseries et plinthes, test préalable sur un angle discret, passages diamantés gradués puis cristallisation et lustrage final.',
    check: 'Contrôle des reflets à la lumière rasante et vérification des seuils en présence du propriétaire.',
    views: ['Sol en marbre rayé avant traitement à Anfa', 'Passage de monobrosse à disques gradués à Anfa', 'Rendu miroir contrôlé après cristallisation à Anfa']
  },
  {
    slug: 'nettoyage-vitres-embruns-villa-ain-diab',
    zone: 'ain-diab',
    service: 'nettoyage-de-vitres',
    title: 'Lavage de baies vitrées et garde-corps marins à Aïn Diab',
    surface: '95 m² de vitrage',
    duration: 'Une demi-journée',
    equipment: 'Perche carbone eau pure déminéralisée, aspirateur de rails, raclette souple et microfibres propres.',
    situation: 'Les dépôts de sel marin et de sable bloquaient les rails coulissants et ternissaient les garde-corps face à la Corniche.',
    plan: 'Aspiration à sec des rails et gorges d’évacuation avant lavage à l’eau déminéralisée sans traces sur deux faces.',
    check: 'Vérification du coulissement des baies et inspection des garde-corps contre le soleil.',
    views: ['Traces de sel sur garde-corps à Aïn Diab', 'Nettoyage des rails et vitrages à l’eau pure à Aïn Diab', 'Baies vitrées propres sans reflets salins à Aïn Diab']
  },
  {
    slug: 'grand-menage-avant-emmenagement-californie',
    zone: 'californie',
    service: 'grand-menage',
    title: 'Grand ménage complet avant emménagement à Californie',
    surface: '340 m²',
    duration: '1 journée (équipe de 4 agents)',
    equipment: 'Aspirateurs HEPA, nettoyeur vapeur pour cuisine et sanitaires, monobrosse légère et produits neutres.',
    situation: 'La villa vacante présentait des placards poussiéreux, une cuisine à dégraisser et trois salles de bain entartrées avant l’arrivée des meubles.',
    plan: 'Organisation par niveau de haut en bas, traitement des intérieurs de placards vides, sanitaires puis lavage mécanisé des sols.',
    check: 'Passage pièce par pièce avant l’arrivée du camion de déménagement.',
    views: ['Pièces vacantes avant grand ménage à Californie', 'Nettoyage approfondi cuisine et placards à Californie', 'Intérieur prêt à emménager à Californie']
  },
  {
    slug: 'nettoyage-canapes-salon-marocain-oasis',
    zone: 'oasis',
    service: 'canapes-tapis-moquettes',
    title: 'Détachage de salon marocain et tapis laine à l’Oasis',
    surface: '14 mètres linéaires de sedari et 2 tapis',
    duration: '4 heures, séchage ventilé',
    equipment: 'Injecteur-extracteur Kärcher Puzzi, brosse douce pour velours, détachant enzymatique neutre.',
    situation: 'Des taches de thé et de poussière marquaient les coussins en velours et deux tapis tissés dans un salon de réception.',
    plan: 'Test de tenue des couleurs sur l’envers, détachage localisé puis injection-extraction maîtrisée à faible humidité résiduelle.',
    check: 'Contrôle tactile et visuel de l’uniformité du tissu après séchage.',
    views: ['Taches sur salon marocain avant intervention à l’Oasis', 'Extraction profonde sur tlamet et coussins à l’Oasis', 'Salon séché et ravivé à l’Oasis']
  },
  {
    slug: 'nettoyage-panneaux-solaires-parc-nouaceur',
    zone: 'nouaceur',
    service: 'nettoyage-panneaux-solaires',
    title: 'Nettoyage de panneaux solaires en toiture d’activité à Nouaceur',
    surface: '160 panneaux photovoltaïques',
    duration: '1 journée à la fraîche',
    equipment: 'Brosses rotatives douces sur perche télescopique et alimentation en eau déminéralisée basse pression.',
    situation: 'La poussière fine et les fientes autour de la zone industrielle réduisaient le rendement de l’installation.',
    plan: 'Intervention tôt le matin hors fort ensoleillement pour éviter le choc thermique, rinçage sans résidus calcaires.',
    check: 'Contrôle visuel de l’absence de voile sec sur chaque rangée.',
    views: ['Dépôts de poussière sur panneaux à Nouaceur', 'Brossage doux à l’eau déminéralisée à Nouaceur', 'Rangées photovoltaïques propres à Nouaceur']
  },
  {
    slug: 'nettoyage-fin-de-chantier-plateaux-casa-anfa',
    zone: 'casa-anfa',
    service: 'nettoyage-fin-de-chantier',
    title: 'Nettoyage après travaux de plateaux neufs à Casa Anfa',
    surface: '410 m²',
    duration: '1 journée et demie',
    equipment: 'Aspirateurs poussières fines H13, grattoirs vitres sécurisés, autolaveuse compacte et produits décapants neutres.',
    situation: 'Voile de ciment sur les plinthes, projections de peinture sur cloisons vitrées et poussière de plâtre avant pose du mobilier.',
    plan: 'Retrait des adhésifs, grattoyage contrôlé des vitrages, aspiration HEPA et lavage mécanique des sols par secteur.',
    check: 'Validation avec le conducteur de travaux avant livraison au preneur.',
    views: ['Résidus après aménagement à Casa Anfa', 'Décapage des plinthes et vitrages à Casa Anfa', 'Plateaux propres prêts pour mobilier à Casa Anfa']
  },
  {
    slug: 'nettoyage-usine-agroalimentaire-berrechid',
    zone: 'berrechid',
    service: 'nettoyage-industriel',
    title: 'Dégraissage et nettoyage d’atelier de production à Berrechid',
    surface: '850 m²',
    duration: '1 nuit hors production',
    equipment: 'Autolaveuse autoportée, dégraissant alimentaire agréé, balises haute visibilité et EPI.',
    situation: 'Accumulation de graisses végétales et poussières d’emballage autour des lignes avant audit qualité.',
    plan: 'Découpage par zones balisées, dégraissage alcalin dosé, rinçage complet et contrôle de siccité avant reprise du poste du matin.',
    check: 'Vérification visuelle et test antidérapant avec le responsable HSE.',
    views: ['Zone industrielle avant dégraissage à Berrechid', 'Passage mécanisé hors production à Berrechid', 'Sol dégraissé et sécurisé à Berrechid']
  }
];

export function nearbyChantiers(area, nearbyAreas) {
  if (!area) return chantiers;
  const orderedSlugs = [area.slug, ...nearbyAreas.map(({ slug }) => slug)];
  return orderedSlugs.flatMap((slug) => chantiers.filter(({ zone }) => zone === slug));
}
