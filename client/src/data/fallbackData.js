export const fallbackData = {
  company: 'EMAS Nettoyage',
  phone: '+212 725 57 25 50',
  phones: ['+212 725 57 25 50'],
  email: 'contact@emas.ma',
  hero: {
    title: 'Société de nettoyage à Casablanca',
    subtitle:
      'EMAS assure le nettoyage professionnel des logements, bureaux, commerces et chantiers à Casablanca et dans les environs. Demandez un devis pour un passage ponctuel ou un entretien régulier.',
    ctaPrimary: 'Demander un Devis',
    ctaSecondary: 'Voir Tous Les Services',
    backgroundImage: 'hero.jpeg'
  },
  services: [
    {
      slug: 'femme-de-menage',
      title: 'Femme de ménage à domicile',
      description: 'EMAS met à votre disposition une femme de ménage pour l’entretien de votre appartement ou de votre maison, pour un passage ponctuel ou régulier.',
      icon: 'bi-house-heart-fill',
      image: '/equipe-menage.jpg',
      images: ['/equipe-menage.jpg', '/services/domicile.jpg', '/services/grand-menage-2.jpg']
    },
    {
      slug: 'nettoyage-de-vitres',
      title: 'Nettoyage de Vitres',
      description: 'Lavage professionnel de vitres, vitrines de magasins, baies vitrées et façades avec équipement adapté et finition sans traces.',
      icon: 'bi-window',
      image: '/services/vitres-1.jpg',
      images: [
        '/services/vitres-1.jpg',
        '/services/vitres-2.png',
        '/services/vitres-3.jpg'
      ]
    },
    {
      slug: 'canapes-tapis-moquettes',
      title: 'Canapés, Tapis et Moquettes',
      description: 'Nettoyage en profondeur par injection-extraction, élimination des taches tenaces, acariens et odeurs sur tous textiles d’intérieur.',
      icon: 'bi-brush',
      image: '/services/canapes-1.jpg',
      images: [
        '/services/canapes-1.jpg',
        '/services/canapes-2.jpg',
        '/services/canapes-3.jpg'
      ]
    },
    {
      slug: 'grand-menage',
      title: 'Grand Ménage',
      description: 'Remise en propre intégrale et approfondie pour appartements et villas, avant ou après déménagement, fêtes ou longue fermeture.',
      icon: 'bi-stars',
      image: '/services/grand-menage-1.png',
      images: [
        '/services/grand-menage-1.png',
        '/services/grand-menage-2.jpg',
        '/services/grand-menage-3.png'
      ]
    },
    {
      slug: 'nettoyage-fin-de-chantier',
      title: 'Nettoyage Fin de Chantier',
      description: 'Évacuation de poussière fine, décapage des sols, élimination des traces de peinture, ciment et plâtre pour un espace prêt à habiter.',
      icon: 'bi-cone-striped',
      image: '/services/chantier-1.jpg',
      images: [
        '/services/chantier-1.jpg',
        '/services/chantier-2.jpg',
        '/services/chantier-3.png'
      ]
    },
    {
      slug: 'traitement-cristallisation-des-sols',
      title: 'Traitement et Cristallisation des Sols',
      description: 'Décapage approfondi, ponçage, lustrage et cristallisation pour redonner éclat et brillance au marbre, carrelage et parquets.',
      icon: 'bi-grid-3x3-gap-fill',
      image: '/services/sols-1.jpg',
      images: [
        '/services/sols-1.jpg',
        '/services/sols-2.jpg',
        '/services/sols-3.png'
      ]
    },
    {
      slug: 'nettoyage-de-bureaux',
      title: 'Nettoyage de Bureaux et Locaux',
      description: 'Entretien quotidien ou périodique des espaces de travail, open spaces, salles de réunion, commerces et sanitaires professionnels.',
      icon: 'bi-building-check',
      image: '/services/bureaux-1.png',
      images: [
        '/services/bureaux-1.png',
        '/services/bureaux-2.png',
        '/services/bureaux-3.png'
      ]
    },
    {
      slug: 'nettoyage-panneaux-solaires',
      title: 'Nettoyage de Panneaux Solaires',
      description: 'Lavage de panneaux photovoltaïques à l’eau déminéralisée à Casablanca, pour villas, entreprises et installations agricoles. Devis selon la surface et l’accès.',
      icon: 'bi-sun-fill',
      image: '/services/solaire-1.jpg',
      images: [
        '/services/solaire-1.jpg',
        '/services/solaire-2.jpg',
        '/services/solaire-3.jpg'
      ]
    }
  ],
  story: {
    heading: 'Une Équipe de Nettoyage Complète et Réactive',
    content:
      'EMAS Nettoyage organise des interventions adaptées aux particuliers, entreprises, syndics, commerces et sites industriels. Nous préparons le planning, les produits, le matériel et le contrôle qualité afin de garantir un service propre, ponctuel et discret.',
    image: '1.jpeg'
  },
  fleet: [
    {
      name: 'Équipe Domicile',
      image: '2.jpeg',
      details: ['Entretien régulier', 'Produits adaptés', 'Intervention ponctuelle', 'Équipe de confiance']
    },
    {
      name: 'Équipe Professionnelle',
      image: '3.jpeg',
      details: ['Bureaux et commerces', 'Planning flexible', 'Matériel professionnel', 'Contrôle qualité']
    },
    {
      name: 'Équipe Chantier et Grand Nettoyage',
      image: '4.jpeg',
      details: ['Fin de travaux', 'Vitres et sols', 'Tapis et canapés', 'Désinfection']
    }
  ],
  gallery: ['5.jpeg', '6.jpeg', '7.jpeg', '8.jpeg', '9.jpeg', '10.jpeg'],
  stats: [
    { label: 'Espaces Nettoyés', value: '1200+' },
    { label: 'Interventions Mensuelles', value: '350+' },
    { label: 'Agents Formés', value: '80+' },
    { label: 'Clients Satisfaits', value: '98%' }
  ],
  partners: [
    { name: 'Atlas Bureaux', initials: 'AB', logo: '/partners/atlas-bureaux.svg' },
    { name: 'Casa Syndic', initials: 'CS', logo: '/partners/casa-syndic.svg' },
    { name: 'Riad Services', initials: 'RS', logo: '/partners/riad-services.svg' },
    { name: 'Nova Events', initials: 'NE', logo: '/partners/nova-events.svg' },
    { name: 'Clinique Al Amal', initials: 'CA', logo: '/partners/clinique-al-amal.svg' },
    { name: 'Market Pro', initials: 'MP', logo: '/partners/market-pro.svg' }
  ],
  testimonials: [
    {
      name: 'Client Particulier',
      role: 'Grand Nettoyage Domicile',
      text: 'Équipe ponctuelle, travail soigné et maison rendue impeccable après l’intervention.'
    },
    {
      name: 'Responsable Bureau',
      role: 'Entretien Professionnel',
      text: 'EMAS Nettoyage garde nos locaux propres avec régularité, discrétion et un vrai sens du détail.'
    },
    {
      name: 'Partenaire Syndic',
      role: 'Espaces Communs',
      text: 'Service fiable pour les halls, escaliers, vitres et parkings. Les résidents voient la différence.'
    }
  ]
};
