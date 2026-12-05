const process = [
  { step: '01', title: 'Décrivez le site', desc: 'Indiquez la ville, la superficie et les zones à entretenir.' },
  { step: '02', title: 'Validez le devis', desc: 'Confirmez les tâches, les horaires d’accès et la fréquence proposée.' },
  { step: '03', title: 'Planifiez l’intervention', desc: 'EMAS organise le passage de l’équipe selon les modalités convenues.' }
];

export const enterpriseServiceDetails = [
  {
    slug: 'nettoyage-de-commerces',
    title: 'Nettoyage de commerces',
    heroTitle: 'Nettoyage de magasins, boutiques et showrooms à Casablanca',
    badge: 'Commerces et espaces de vente',
    icon: 'bi-shop',
    seoTitle: 'Nettoyage de commerces et magasins au Maroc',
    seoDescription: 'Nettoyage de magasins, boutiques et showrooms à Casablanca et au Maroc. EMAS entretient vitrines, sols, comptoirs et espaces d’accueil. Demandez un devis.',
    quoteGuidance: {
      title: 'Devis d’entretien pour une boutique ou un showroom',
      description: 'Précisez la surface de vente, les horaires d’ouverture et la fréquence de passage. Pour le lavage des vitrines, indiquez aussi leur nombre, leurs dimensions et leur accessibilité.'
    },
    shortDescription: 'EMAS planifie le nettoyage de votre magasin au Maroc selon vos horaires d’ouverture pour préparer l’espace de vente avant l’arrivée de vos clients.',
    images: ['/services/bureaux.jpg', '/services/vitres-1.jpg'],
    highlights: ['Boutiques et showrooms', 'Horaires adaptés à l’ouverture', 'Vitrines, sols et surfaces de vente'],
    detailedOverview: 'Le nettoyage d’un magasin doit tenir compte du passage des clients et des zones les plus visibles. EMAS définit avec vous les surfaces à traiter et les créneaux d’intervention. Le devis peut distinguer l’entretien courant du nettoyage des vitrines et du lustrage des sols, selon les besoins du commerce.',
    checklist: [
      { title: 'Vitrines et portes vitrées', desc: 'Nettoyage des surfaces vitrées accessibles à l’entrée et dans l’espace de vente.' },
      { title: 'Sols et zones de passage', desc: 'Aspiration ou lavage selon le revêtement et la fréquentation du magasin.' },
      { title: 'Comptoirs et présentoirs', desc: 'Dépoussiérage des surfaces accessibles, selon les consignes de rangement convenues.' }
    ],
    faqs: [
      { q: 'Proposez-vous un entretien régulier des magasins avant ouverture ?', a: 'Indiquez vos horaires et les zones prioritaires, comme le sol de vente ou les comptoirs. Définissez le créneau et la fréquence avec l’équipe lors du devis.' },
      { q: 'Le nettoyage des vitrines peut-il être inclus ?', a: 'Oui. Précisez leur nombre, leur taille et leur accessibilité pour que le devis couvre le travail nécessaire.' }
    ]
  },
  {
    slug: 'nettoyage-industriel',
    title: 'Nettoyage industriel',
    heroTitle: 'Nettoyage industriel de dépôts et d’entrepôts à Casablanca',
    badge: 'Industrie et logistique',
    icon: 'bi-gear-wide-connected',
    seoTitle: 'Nettoyage industriel et entrepôts Maroc',
    seoDescription: 'Nettoyage de dépôts, entrepôts et locaux industriels à Casablanca et au Maroc. Devis EMAS selon les sols, les zones de stockage et les consignes du site.',
    quoteGuidance: {
      title: 'Devis de nettoyage d’entrepôt ou de dépôt',
      description: 'Indiquez les surfaces à traiter, l’état des sols industriels et les créneaux possibles. Précisez si le décapage des sols, les zones de stockage ou les vestiaires sont inclus.'
    },
    shortDescription: 'EMAS organise le nettoyage de votre site industriel au Maroc, des zones de stockage aux espaces sociaux, selon vos contraintes d’exploitation.',
    images: ['/services/chantier-2.jpg', '/services/sols-1.jpg'],
    highlights: ['Dépôts et sites logistiques', 'Entretien des sols industriels', 'Organisation adaptée aux consignes du site'],
    detailedOverview: 'Dans un dépôt ou un entrepôt en activité, les zones à nettoyer, les flux de circulation et les créneaux d’accès doivent être définis avant le passage. Pour établir le devis, précisez le revêtement des sols, le type de salissures et les zones à traiter. EMAS peut aussi prévoir l’entretien des vestiaires, réfectoires et sanitaires.',
    checklist: [
      { title: 'Aires de stockage et de circulation', desc: 'Retrait des poussières et nettoyage des zones accessibles prévues au devis.' },
      { title: 'Sols industriels', desc: 'Choix du nettoyage ou du décapage en fonction du revêtement et de l’état du sol.' },
      { title: 'Locaux sociaux', desc: 'Entretien des vestiaires, sanitaires et réfectoires selon la fréquence convenue.' }
    ],
    faqs: [
      { q: 'Que faut-il préciser pour un devis de nettoyage industriel ?', a: 'Indiquez la superficie, le revêtement, les salissures, les zones à entretenir et vos consignes d’accès au site.' },
      { q: 'Peut-on nettoyer un entrepôt logistique en activité ?', a: 'Le passage se prépare avec vous. Signalez les zones occupées, les voies de circulation et les accès sensibles pour définir la méthode et l’ordre des interventions.' }
    ]
  },
  {
    slug: 'nettoyage-parties-communes',
    title: 'Nettoyage de parties communes',
    heroTitle: 'Nettoyage d’immeubles et de parties communes à Casablanca',
    badge: 'Syndics et copropriétés',
    icon: 'bi-door-open-fill',
    seoTitle: 'Nettoyage immeubles et copropriétés',
    seoDescription: 'EMAS entretient les parties communes des immeubles et résidences au Maroc : halls, escaliers, ascenseurs et parkings selon les besoins du syndic.',
    quoteGuidance: {
      title: 'Devis de nettoyage d’immeuble pour un syndic',
      description: 'Indiquez le nombre d’étages, de cages d’escalier et d’ascenseurs. Précisez la fréquence souhaitée pour l’entretien des parties communes et les besoins du parking.'
    },
    shortDescription: 'EMAS prépare avec les syndics et gestionnaires de copropriétés au Maroc un planning d’entretien adapté au passage des résidents.',
    images: ['/services/sols-2.jpg', '/services/vitres-2.png'],
    highlights: ['Immeubles et résidences', 'Entretien ponctuel ou régulier', 'Planning par espace commun'],
    detailedOverview: 'Le hall, les paliers et les ascenseurs n’ont pas toujours besoin de la même fréquence de nettoyage. EMAS peut préparer un planning qui précise les zones à traiter à chaque passage et les interventions à prévoir séparément, par exemple le lavage du parking ou des vitrages communs.',
    checklist: [
      { title: 'Entrée, paliers et escaliers', desc: 'Balayage, lavage et dépoussiérage des surfaces accessibles des zones de passage.' },
      { title: 'Ascenseurs et vitrages communs', desc: 'Entretien des cabines, des portes et des vitrages selon le planning convenu.' },
      { title: 'Parkings et zones de collecte', desc: 'Nettoyage des sols et entretien des zones de collecte lorsqu’ils sont prévus au devis.' }
    ],
    faqs: [
      { q: 'Proposez-vous un contrat d’entretien pour les copropriétés ?', a: 'Oui. Précisez le nombre de bâtiments, les étages, les zones communes et la fréquence envisagée pour obtenir une proposition.' },
      { q: 'Peut-on inclure le parking ?', a: 'Oui, indiquez la surface, le revêtement et les conditions d’accès au moment de la demande.' }
    ]
  },
  {
    slug: 'nettoyage-evenementiel',
    title: 'Nettoyage événementiel',
    heroTitle: 'Nettoyage événementiel à Casablanca avant, pendant et après la réception',
    badge: 'Salons, séminaires et réceptions',
    icon: 'bi-calendar2-check',
    seoTitle: 'Nettoyage événementiel Casablanca Maroc',
    seoDescription: 'Nettoyage de salons, séminaires et réceptions au Maroc. EMAS organise la préparation du lieu, l’entretien pendant l’événement et la remise en état.',
    quoteGuidance: {
      title: 'Devis de nettoyage après un salon ou une réception',
      description: 'Précisez le lieu, la date, le nombre de participants et l’heure de restitution. Indiquez si le nettoyage événementiel doit aussi couvrir la préparation ou les passages pendant le salon.'
    },
    shortDescription: 'EMAS planifie le nettoyage de votre lieu de réception au Maroc selon les horaires d’installation, d’accueil du public et de démontage.',
    images: ['/services/bureaux-3.png', '/services/sols-3.png'],
    highlights: ['Salons et événements professionnels', 'Intervention selon le déroulé', 'Remise en état du lieu'],
    detailedOverview: 'Pour coordonner le nettoyage d’un événement, indiquez les horaires d’accès, les espaces utilisés et les consignes de restitution du lieu. Le devis peut couvrir la préparation, l’entretien des zones fréquentées pendant l’événement et le nettoyage final après le démontage.',
    checklist: [
      { title: 'Préparation du site', desc: 'Nettoyage des sols, accès et zones d’accueil avant l’arrivée des participants.' },
      { title: 'Entretien pendant l’événement', desc: 'Passages convenus dans les zones d’accueil, sanitaires et espaces de collecte.' },
      { title: 'Remise en état après le démontage', desc: 'Ramassage des déchets et nettoyage des surfaces prévues selon les consignes du site.' }
    ],
    faqs: [
      { q: 'Peut-on réserver uniquement le nettoyage après un salon professionnel ?', a: 'Oui. Indiquez l’horaire de fin du démontage des stands, les surfaces à remettre en état et l’heure limite de restitution du lieu.' },
      { q: 'Quelles informations préparer pour le devis ?', a: 'Précisez la date, la ville, les espaces concernés, les horaires d’accès et les phases où une équipe est nécessaire.' }
    ]
  }
].map((service) => ({ ...service, equipment: [], process }));
