import { specializedServiceCatalog } from './specializedServiceCatalog.js';

const bodies = [
  {
    slug: 'nettoyage-vitres-en-hauteur-nacelle',
    heading: 'Nettoyage de vitres en hauteur avec nacelle à Casablanca',
    description: 'Façades vitrées, verrières et baies difficiles d’accès à Casablanca. Faites vérifier les accès et demandez un devis gratuit pour le lavage en hauteur.',
    related: ['nettoyage-de-vitres', 'nettoyage-de-bureaux', 'nettoyage-fin-de-chantier'],
    sections: [
      ['Repérer les surfaces et leurs accès', [
        'Un relevé distingue les portes vitrées, les panneaux fixes, les bandeaux, les verrières et les fenêtres qui s’ouvrent. Les faces intérieures et extérieures sont comptées séparément quand les accès diffèrent. Une photo prise depuis un point sûr aide à repérer balcons, auvents et retraits de façade. Les photos du pied de bâtiment sont aussi importantes que celles des étages, notamment quand un portail, un parking ou une pente réduit la place disponible.',
        'Pour un immeuble à Sidi Maârouf ou à Casa Finance City, indiquez le nom du gestionnaire et les règles d’accès du site. Dans une résidence à Anfa, précisez quels lots sont concernés et si une cour privée peut être utilisée. Un bâtiment à la Marina peut présenter des dépôts salins plus marqués côté mer. Distinguer les orientations aide à évaluer les salissures et à organiser le contrôle visuel.'
      ]],
      ['Choisir entre nacelle et travail depuis le sol', [
        'Une perche peut convenir lorsque les vitrages sont accessibles depuis le sol et que le recul est suffisant. Elle réduit l’occupation au pied de façade. Une plateforme élévatrice peut être envisagée pour atteindre un retour de façade, une avancée ou un vitrage qui demande un contrôle de près. Le choix tient compte de la portée, du déport, des obstacles et des possibilités de circulation. Pour une verrière ou un accès particulier, le repérage peut révéler qu’une autre entreprise ou une solution d’accès permanente doit être mobilisée.',
        'Le responsable du site peut signaler une dalle sur parking, une rampe, des regards ou des installations enterrées. La portance et la stabilité doivent être vérifiées par les personnes compétentes, avec les contraintes du matériel et du bâtiment. Sur une rue commerçante, la disponibilité du trottoir, les autorisations nécessaires et le maintien d’une entrée utilisable sont à organiser avant le jour du passage.'
      ]],
      ['Organiser le balisage et les conditions de travail', [
        'Le périmètre au sol et les déplacements de l’équipement sont prévus avec le gestionnaire. Les passants, les véhicules et les livraisons doivent être tenus à l’écart des zones de travail. La plateforme est utilisée par des intervenants formés et conformément aux consignes du matériel. L’équipe vérifie notamment les conditions météorologiques et les dégagements autour de la façade. Si le vent ou la circulation empêche de maintenir les conditions prévues, le passage peut être décalé.',
        'Dans un bâtiment occupé, la préparation inclut l’annonce aux occupants, la fermeture éventuelle de certaines fenêtres et l’identification des entrées à garder ouvertes. Convenez d’un contact joignable et d’un ordre de passage par travée. Cela permet de remettre progressivement les accès en service et d’éviter de mobiliser inutilement la sécurité de l’immeuble.'
      ]],
      ['Adapter le lavage au vitrage et aux finitions', [
        'Les accessoires dépendent du support et de son état. Le mouilleur et la raclette servent aux vitrages accessibles dont la finition permet ce geste. L’eau pure et une brosse appropriée peuvent convenir à un lavage depuis le sol. Une microfibre propre permet de reprendre les bordures et les châssis inclus. Signalez les films solaires, les couches de protection, les joints anciens et les traitements hydrofuges avant de sélectionner un produit. Un essai discret permet de vérifier la compatibilité sur un vitrage sensible.',
        'Les projections de colle, de peinture ou de mortier sont photographiées séparément. Une façade sortie de chantier peut cumuler poussière abrasive et résidus adhérents. Il faut aussi préciser l’état des joints et des pièces métalliques voisines. Le devis distingue les tâches prévues pour les marques adhérentes et le lavage courant, afin que le résultat attendu puisse être vérifié au moment du contrôle.'
      ]],
      ['Contrôler la façade et préparer le prochain passage', [
        'Le contrôle visuel porte sur les travées convenues, les angles, les châssis inclus et les traces de ruissellement. Examiner la façade depuis plusieurs points permet de repérer un voile ou une coulure que la lumière ne révèle pas sous le même angle. Le gestionnaire peut valider une zone témoin avant la suite du passage, notamment sur un bâtiment qui associe plusieurs types de vitrage.',
        'Pour suivre un entretien régulier, conservez le relevé des faces traitées, des accès et des créneaux utilisables. Avant une nouvelle intervention, signalez un changement de signalétique, un aménagement du trottoir, une restriction du parking ou des travaux. Un cahier des charges indiquant les surfaces, le moyen d’accès et les protections facilite la comparaison des propositions.'
      ]],
      ['Préparer le devis pour une façade à accès difficile', [
        'Transmettez si possible un plan ou un croquis de chaque façade avec sa largeur et le nombre de niveaux. Signalez les zones écartées, les vitrages en retrait et les surfaces qui doivent être lavées sur deux faces. Un devis distingue le lavage, la mobilisation du matériel et les créneaux d’occupation, ce qui aide à comparer une intervention ponctuelle et plusieurs passages planifiés sur le même bâtiment. Demandez aussi qui valide le balisage et qui prévient les locataires.'
      ]]
    ],
    faqs: [
      { q: 'La nacelle est-elle nécessaire pour toute façade vitrée à Casablanca ?', a: 'Le choix dépend de la hauteur, du déport, des obstacles et de l’état du sol. Un repérage permet d’étudier une perche depuis le sol ou une plateforme adaptée.' },
      { q: 'Quelles photos joindre pour un devis de vitres en hauteur ?', a: 'Depuis un endroit sûr, photographiez la façade de face, ses côtés, les vitrages fixes et l’espace au sol. Indiquez le nombre de niveaux et les accès qui restent ouverts au public.' },
      { q: 'Le lavage peut-il se faire pendant les horaires de bureaux ?', a: 'Un passage par travées est envisageable si les circulations peuvent rester séparées du chantier. Le créneau se valide avec le gestionnaire et selon les conditions de sécurité et la météo.' },
      { q: 'Comment sont pris en compte les films solaires et résidus de chantier ?', a: 'Indiquez les surfaces traitées et joignez des photos des résidus. Leur retrait est évalué séparément selon le vitrage et la compatibilité des outils.' }
    ]
  },
  {
    slug: 'nettoyage-fin-de-bail-etat-des-lieux',
    heading: 'Nettoyage de fin de bail avant état des lieux à Casablanca',
    description: 'Préparez votre état des lieux à Casablanca avec un nettoyage de fin de bail pièce par pièce. Demandez un devis gratuit selon la surface et les priorités.',
    related: ['grand-menage', 'nettoyage-de-vitres', 'canapes-tapis-moquettes', 'nettoyage-fin-de-chantier'],
    sections: [
      ['Définir les pièces et les équipements à restituer', [
        'Préparez une liste des pièces visitées lors de l’état des lieux et des équipements qui appartiennent au logement. Dans un appartement meublé, relevez séparément les assises, le réfrigérateur, le four et les rangements à rendre vides. Dans un logement non meublé, identifiez les plinthes, les portes, les radiateurs accessibles et les placards à dépoussiérer. Les balcons, garages et caves figurent au devis lorsqu’ils sont signalés. Des photos prises avant le départ des meubles permettent de repérer l’état de la cuisine et des sanitaires.',
        'Au Maârif ou à Racine, demandez au gardien l’accès qui convient au matériel et vérifiez la disponibilité de l’ascenseur. À Bouskoura, une villa peut avoir une annexe ou des baies côté jardin qui nécessitent un passage distinct. À Mohammedia, prévoyez les dépôts de sable sur les rails extérieurs si le logement est exposé au littoral.'
      ]],
      ['Trouver le bon créneau entre déménagement et visite', [
        'Le moment le plus pratique se situe après le départ des cartons et avant la visite avec le bailleur ou l’agence. Les pièces dégagées donnent accès aux angles, au dessus des placards et aux zones sous les meubles. Lorsque des objets restent dans le logement, indiquez ce qu’il est possible de déplacer. Convenez d’un contact pour la remise des clés, d’un point de rendez-vous et de dispositions pour que l’eau et l’électricité restent disponibles.',
        'Renseignez la date et l’heure de l’état des lieux dès la demande. L’équipe peut alors examiner l’ordre des tâches selon les priorités et la disponibilité des pièces. Si l’intervention inclut des textiles ou des sols qui demandent du séchage, prévoyez une marge avant la visite. Pensez également aux zones communes traversées après le ménage, surtout si les derniers cartons doivent encore sortir.'
      ]],
      ['Traiter cuisines, sanitaires et surfaces de contact', [
        'Le nettoyage suit une liste convenue plutôt qu’un résultat uniforme pour toutes les pièces. En cuisine, les traces de graisse sur les façades et les surfaces accessibles n’impliquent pas automatiquement le démontage de la hotte ou le nettoyage intérieur du four. Indiquez si les placards seront vides et si le réfrigérateur aura été débranché et dégagé. Le produit est choisi selon les matériaux, car un plan en pierre naturelle, un stratifié et un inox brossé ne se traitent pas de la même manière.',
        'Dans les sanitaires, l’équipe distingue les dépôts superficiels, les joints et les traces qui relèvent de l’état du support. Les microfibres et accessoires sont séparés par usage. Sur les surfaces fragiles, un essai discret permet de vérifier la compatibilité avant le traitement. Signalez les produits déjà appliqués et les éléments qui présentent une fissure, une fuite ou du jeu avant de convenir du périmètre.'
      ]],
      ['Lister les vitres, textiles et travaux à traiter séparément', [
        'Pour les fenêtres, indiquez les faces accessibles, les ouvrants fixes et les rails de baies. L’accès extérieur peut nécessiter une autre organisation que le nettoyage intérieur, notamment lorsque le vitrage donne sur un balcon étroit ou reste inaccessible. Pour un canapé ou un tapis, donnez les dimensions, la nature des fibres, les taches et le temps de séchage disponible avant la remise des clés.',
        'Après une peinture ou une rénovation, signalez les poussières et les résidus collés, qui relèvent parfois d’une remise en état après travaux. Les rayures, brûlures, joints dégradés et réparations correspondent à d’autres tâches. Noter ces différences avant la visite aide à présenter un état fidèle du logement sans risquer d’endommager un revêtement en cherchant à retirer une marque permanente.'
      ]],
      ['Faire une dernière visite pièce par pièce', [
        'Avant de rendre les clés, contrôlez les surfaces convenues à la lumière du jour lorsque c’est possible. Ouvrez les placards nettoyés, regardez le bas des plinthes et vérifiez les rebords derrière les portes. Si une pièce n’était pas accessible, indiquez-la avec le contact sur place. Des photos prises avec son accord permettent de conserver un repère du jour du passage et de revenir sur les points signalés.',
        'La restitution du logement et le dépôt de garantie se traitent avec les parties au bail. Le nettoyage vise la propreté des espaces compris dans le devis. Pour une demande précise, transmettez la liste de l’agence et signalez quels éléments doivent rester en place, quelles surfaces sont fragiles et quelles pièces sont prioritaires si les clés ne peuvent être remises qu’à un horaire fixe.'
      ]],
      ['Anticiper les besoins dans un logement qui change d’occupant', [
        'Si les nouveaux occupants arrivent le même jour, indiquez l’heure d’accès prévue pour leur déménageur. Une cuisine ou une salle d’eau peut devoir être disponible avant le reste du logement. Protégez l’itinéraire depuis l’entrée si les meubles doivent encore circuler. En cas de reprise d’une tache ou d’un rail oublié, transmettez une photo et l’emplacement exact au contact sur place avant de fermer le logement. Précisez aussi à qui rendre chaque trousseau.'
      ]]
    ],
    faqs: [
      { q: 'Peut-on nettoyer un appartement encore meublé avant l’état des lieux ?', a: 'Oui, selon l’accès. Indiquez les meubles qui restent sur place et les surfaces qu’il est possible de dégager, ainsi que les rangements à nettoyer.' },
      { q: 'Le four et le réfrigérateur sont-ils compris dans le nettoyage de fin de bail ?', a: 'Précisez les appareils à inclure ainsi que leur état. Le périmètre du devis précise si un nettoyage intérieur, un dégraissage ou un autre travail est prévu.' },
      { q: 'Quand prévoir le passage avant la remise des clés à Casablanca ?', a: 'Idéalement après le déménagement, en gardant une marge avant l’état des lieux pour le séchage et le contrôle du logement.' },
      { q: 'Quelles informations donner pour le devis de sortie ?', a: 'Indiquez le quartier, la surface, le nombre de pièces, la date de sortie et les annexes ou appareils concernés. Quelques photos des zones prioritaires facilitent l’estimation.' }
    ]
  },
  {
    slug: 'nettoyage-apres-sinistre-incendie-inondation',
    heading: 'Nettoyage après incendie ou inondation à Casablanca',
    description: 'Préparez le nettoyage d’un local après incendie ou dégât des eaux à Casablanca. Repérage du site sécurisé, périmètre détaillé et devis gratuit.',
    related: ['nettoyage-fin-de-chantier', 'nettoyage-industriel', 'nettoyage-de-bureaux'],
    sections: [
      ['Faire valider l’accès et préparer les informations', [
        'Gardez les pièces sinistrées fermées tant que les autorités ou les professionnels compétents n’ont pas confirmé que l’accès est possible. Un tableau électrique mouillé, un plafond déformé, une odeur de gaz ou des matériaux détériorés doivent être signalés. Les personnes chargées du nettoyage ne se substituent pas à l’électricien, au plombier, à l’expert structure ou aux secours. Si de l’eau reste présente ou si la source du dégât n’est pas maîtrisée, indiquez-le dès le premier échange afin de faire vérifier la suite.',
        'Préparez l’adresse, le niveau du local, la date de l’événement et la liste des pièces touchées. Joignez uniquement des photos prises depuis un endroit autorisé et sûr. À Mohammedia, un rez-de-chaussée exposé au ruissellement et un appartement touché par une fuite à l’étage ne présentent pas les mêmes accès. À Aïn Sebaâ, précisez si l’incident concerne un atelier, un dépôt ou des bureaux séparés.'
      ]],
      ['Après un incendie, distinguer les dépôts des dégâts matériels', [
        'Lors du repérage, les traces sur les surfaces dures sont distinguées des matériaux poreux, des éléments chauffés et des éléments susceptibles d’être fragilisés. Les dépôts de suie ne se traitent pas de manière uniforme sur un vitrage, une peinture, un plafond ou un équipement électrique. Le choix des opérations vient après l’identification des supports et de la nature des résidus. Des conduits, gaines ou équipements peuvent demander une expertise dédiée avant leur remise en service.',
        'Le dossier doit préciser les surfaces à nettoyer, les biens à préserver et les pièces qui restent hors périmètre. Dans un commerce du centre-ville qui souhaite rouvrir par zone, le contact sur place peut indiquer les accès autorisés et les espaces à isoler. Le nettoyage des traces visibles et la réparation des installations font l’objet de validations distinctes.'
      ]],
      ['Après une inondation, cadrer le nettoyage et l’assèchement', [
        'Une fois les lieux sécurisés, le repérage relève les dépôts, les revêtements et les zones où l’humidité peut persister derrière une plinthe ou sous un sol. Signalez la provenance présumée de l’eau, la durée de contact et les pièces situées sous le niveau de la rue. Les eaux contaminées, les dégâts étendus et les moisissures importantes nécessitent une évaluation spécialisée. L’assèchement technique, lorsqu’il est indiqué, fait l’objet d’un suivi séparé avant la remise en service.',
        'Pour une villa de Dar Bouazza ou de Bouskoura, séparez les locaux habités des annexes, caves et garages. Pour un site professionnel, identifiez les archives, les stocks et les voies qui doivent rester accessibles. Une surface nette en apparence peut conserver de l’humidité dans le support. La décision de fermer une cloison ou de remettre un revêtement appartient aux intervenants qualifiés après leur contrôle.'
      ]],
      ['Conserver les éléments utiles à l’assurance et au devis', [
        'Demandez à votre assureur ou expert quelles preuves conserver avant de déplacer ou d’évacuer des biens. Indiquez les délais et autorisations communiqués, le contact qui ouvre le site et les mesures déjà mises en place. Le repérage distingue les objets à sauvegarder, ceux à faire évaluer et les déchets à remettre à une filière appropriée. Cette liste évite de mélanger une demande de nettoyage avec le remplacement de biens ou l’évacuation spécialisée.',
        'Pour comparer des propositions, vérifiez les surfaces, les opérations retenues et les exclusions. Le lavage d’un carrelage accessible et les travaux sur des matériaux contaminés ne peuvent pas être estimés à partir du même périmètre. Demandez aussi comment seront gérés l’accès, l’alimentation électrique validée et le point de collecte si plusieurs équipes doivent intervenir.'
      ]],
      ['Valider le périmètre avant la restitution', [
        'Le contrôle se fait avec le référent sur les zones convenues. Il relève les surfaces traitées, les traces résiduelles et les zones suspendues pour manque d’accès ou pour intervention d’un autre métier. La validation du nettoyage porte sur les tâches effectuées. Un spécialiste détermine, selon le cas, les conditions de remise en service des équipements et la suite des travaux de restauration.',
        'Si la demande concerne plusieurs sites, préparez un inventaire par adresse plutôt qu’une surface totale. Pour un dépôt de Had Soualem, indiquez les voies de circulation qui peuvent être libérées. Pour un logement à Casablanca, identifiez la pièce fermée et le contact du syndic. Ces précisions permettent de planifier la visite et de limiter le risque de déplacement inutile.'
      ]],
      ['Organiser l’intervention quand plusieurs métiers se succèdent', [
        'Identifiez la personne qui autorise l’entrée des différentes équipes et peut confirmer qu’une zone est libérée. Pour un commerce, distinguez la réception des livraisons, l’utilisation des réserves et les horaires d’accès des entreprises. Pour un logement, signalez les pièces qui doivent rester fermées et les biens dont l’expert n’a pas encore validé le déplacement. Fixez un point de contrôle convenu avant de faire revenir les occupants ou les équipes qui poseront les nouveaux revêtements.'
      ]]
    ],
    faqs: [
      { q: 'Peut-on demander un nettoyage après sinistre avant la fin de l’expertise ?', a: 'Vérifiez avec votre assureur les consignes de conservation et d’accès. Le nettoyage est étudié après sécurisation du site et selon le périmètre autorisé.' },
      { q: 'Que faire si le local est encore inondé ou si l’électricité a été touchée ?', a: 'Restez hors des zones à risque et faites intervenir les autorités ou les professionnels compétents. Signalez l’eau encore présente au moment de la demande.' },
      { q: 'Le devis indicatif couvre-t-il la remise en état complète après un incendie ?', a: 'Le tarif indicatif correspond à un nettoyage localisé sur un site accessible. Les travaux électriques, structurels, l’assèchement technique et l’intervention sur des matériaux dangereux sont à évaluer séparément.' },
      { q: 'Que faut-il indiquer lors du premier appel à Casablanca ?', a: 'Donnez le quartier, la nature du sinistre, la surface accessible et les consignes de sécurité reçues. Joignez des photos prises en sécurité si vous en disposez.' }
    ]
  },
  {
    slug: 'nettoyage-et-desinfection-cabinets-medicaux-cliniques',
    heading: 'Nettoyage et désinfection de cabinets médicaux et cliniques à Casablanca',
    description: 'Organisez le nettoyage des surfaces d’un cabinet médical ou d’une clinique à Casablanca selon le protocole du site. Demandez un devis gratuit.',
    related: ['nettoyage-de-bureaux', 'nettoyage-de-vitres', 'nettoyage-parties-communes'],
    sections: [
      ['Définir les locaux et les responsabilités du prestataire', [
        'Le plan des locaux distingue l’accueil, la salle d’attente, les bureaux, les sanitaires et les espaces de consultation. Chaque pièce peut avoir des surfaces, des horaires et des consignes différents. Le référent indique les pièces accessibles à l’équipe d’entretien, les zones réservées au personnel soignant et les éléments qui nécessitent une autorisation. La stérilisation des instruments et la gestion des déchets de soins restent dans les circuits prévus par l’établissement.',
        'Pour un cabinet au Maârif ou à Gauthier, transmettez l’adresse et l’étage, les plages de consultation et l’emplacement du matériel. Une clinique à Anfa peut avoir plusieurs accès de service et des consignes propres à chaque unité. La préparation par secteur permet de distinguer les espaces administratifs, les circulations ouvertes aux patients et les locaux à accès contrôlé.'
      ]],
      ['Adapter les produits et les accessoires au protocole du site', [
        'Le nettoyage des surfaces environnementales suit les consignes de l’établissement. Les détergents et, lorsque le protocole le prévoit, les désinfectants sont sélectionnés selon leurs usages indiqués et leur compatibilité avec les matériaux. Les conditions d’application et le temps de contact sont ceux du produit et de la procédure validée. Le référent peut indiquer les surfaces sensibles, les appareils à protéger et les produits qui sont déjà utilisés dans chaque pièce.',
        'Un chariot organisé par usage et des microfibres identifiées aident à conserver une séparation entre les zones. Le matériel utilisé dans les sanitaires suit un circuit distinct de celui des espaces d’accueil ou de consultation. Les besoins en consommables, le lieu de stockage et les équipements de protection sont convenus avec le site. Quand une finition est inconnue, une vérification de compatibilité est réalisée avant d’appliquer la méthode sur une surface entière.'
      ]],
      ['Planifier le passage autour des patients et du personnel', [
        'Le planning doit préciser quelles pièces sont disponibles avant ouverture, après fermeture ou entre des créneaux réservés. Pour un cabinet dentaire, une salle utilisée pendant la journée peut avoir un circuit et des responsabilités différents de ceux de l’accueil. Dans un espace partagé à Sidi Maârouf, vérifiez qui ouvre les portes, quelles salles restent occupées et où le chariot peut être préparé. Prévoyez le séchage et le balisage des passages humides.',
        'Les poignées, interrupteurs et autres points de contact concernés sont relevés avec le référent. Les objets personnels, dossiers et équipements ne sont manipulés que selon les consignes du site. Lorsque des consultations ont lieu en horaires décalés, organisez un passage par pièce plutôt qu’un accès général. Le personnel peut ainsi signaler un local momentanément indisponible sans interrompre toutes les tâches prévues.'
      ]],
      ['Tracer les tâches et gérer les écarts', [
        'Une fiche de passage simple peut identifier la date, les pièces traitées, les tâches convenues et le contact qui a validé les points particuliers. Le registre du site précise la manière de signaler une surface endommagée, un manque de consommables ou une pièce fermée. Si une situation dépasse le protocole de l’entretien courant, l’équipe en informe le référent pour qu’il donne les consignes adaptées avant toute reprise.',
        'Lors d’un changement de configuration, comme l’ouverture d’une seconde salle ou le déplacement de l’accueil, actualisez le plan et les priorités. En cas d’intervention après travaux, traitez les résidus de chantier dans un périmètre distinct avant d’organiser l’entretien courant. Les horaires, le stockage des accessoires et l’accès aux points d’eau doivent être revus avec les personnes qui utilisent les lieux.'
      ]],
      ['Préparer un devis comparable pour un cabinet ou une clinique', [
        'Indiquez la superficie par type de pièce, la fréquence souhaitée et les horaires d’ouverture. Joignez les tâches de nettoyage et de désinfection prévues par votre protocole, ainsi que les consignes de confidentialité et d’accès. Pour une clinique, identifiez l’unité concernée et le référent qui confirme la méthode et les limites. La surface seule ne décrit ni le nombre de passages, ni le temps de libération des salles, ni les contraintes de circulation.',
        'Le devis distingue le passage ponctuel de l’entretien récurrent et indique les produits et matériels convenus. Lorsque plusieurs prestataires sont consultés, comparez le même périmètre, avec les mêmes horaires et fréquences. Convenez aussi d’un premier contrôle avec le référent. Cela aide à préciser les points de contact prioritaires et à ajuster le planning s’il existe un écart entre la procédure et l’usage quotidien des locaux.'
      ]],
      ['Préparer le premier passage avec le référent hygiène', [
        'Avant le premier créneau, prévoyez un repérage avec la personne qui connaît les circuits du cabinet. Identifiez l’arrivée du personnel, le rangement des accessoires et le lieu où les consommables sont remis au prestataire. Convenez du support de suivi et des coordonnées à utiliser si une salle reste inaccessible. Lorsque le cabinet est partagé par plusieurs praticiens, précisez qui valide chaque local et quelles consignes s’appliquent aux zones communes entre deux consultations.'
      ]]
    ],
    faqs: [
      { q: 'Quelles surfaces sont concernées par le nettoyage d’un cabinet médical ?', a: 'Le périmètre est validé avec le référent du cabinet. Il peut comprendre sols, poignées, surfaces d’accueil et sanitaires selon les limites prévues par le protocole du site.' },
      { q: 'Comment choisissez-vous le désinfectant ?', a: 'Les produits et usages sont établis avec le référent selon le protocole, les indications du fabricant et la compatibilité des surfaces. Le devis précise le matériel envisagé.' },
      { q: 'Peut-on intervenir en dehors des consultations à Casablanca ?', a: 'Indiquez les horaires de fermeture et les conditions d’accès. Le passage est confirmé selon la disponibilité du site et l’organisation par pièce.' },
      { q: 'La stérilisation des instruments est-elle comprise ?', a: 'La prestation concerne l’entretien des surfaces convenues. La stérilisation des instruments et les déchets de soins relèvent des circuits de l’établissement.' }
    ]
  },
  {
    slug: 'nettoyage-parking-et-parties-communes-syndic',
    heading: 'Nettoyage de parking et parties communes pour syndics à Casablanca',
    description: 'Halls, escaliers, rampes et parkings de copropriété à Casablanca. Comparez les prestations ponctuelles ou régulières et demandez un devis gratuit.',
    related: ['nettoyage-parties-communes', 'nettoyage-industriel', 'traitement-cristallisation-des-sols'],
    sections: [
      ['Cartographier le parking et les parties communes', [
        'Le syndic peut préparer un plan simple avec les halls, les escaliers, les ascenseurs, les locaux techniques à accès limité et les niveaux de stationnement. Pour le parking, distinguez les allées, les rampes, les passages piétons et les places privatives dont le nettoyage a été autorisé. Relevez aussi les passages étroits, la hauteur libre et les portes d’accès. Si des surfaces sont partagées entre deux copropriétés ou avec un commerce, identifiez le responsable qui peut valider les tâches.',
        'Au Belvédère ou à Hay Hassani, le repérage peut distinguer plusieurs entrées portant des noms proches. Dans une résidence de la Marina, précisez l’accès piéton et la rampe que le matériel peut emprunter sans gêner les véhicules. À Mohammedia, indiquez si le hall exposé au littoral doit être traité plus fréquemment que les paliers intérieurs.'
      ]],
      ['Adapter la méthode au dallage, au marbre et aux accès', [
        'Le revêtement guide le choix du matériel. Un dallage en béton accessible peut permettre l’usage d’une balayeuse ou d’une autolaveuse adaptée. Un passage étroit et les marches se préparent avec des outils plus compacts. Une finition en marbre, une peinture de marquage ou un revêtement résiné peut demander un autre accessoire ou un autre produit. Les essais sur une zone discrète permettent d’évaluer l’effet de la méthode, surtout sur une surface ancienne ou déjà traitée.',
        'Distinguez poussières sèches, traces de pneus et dépôts huileux. Signalez les écoulements, les siphons, leur accessibilité et les consignes du site sur les eaux de lavage. Les opérations prévues et le traitement des résidus sont confirmés après observation. Le lavage mécanisé ne donne pas le même résultat sur un dépôt récent et sur une tache ancienne incrustée dans le béton.'
      ]],
      ['Maintenir la circulation et organiser les zones de séchage', [
        'Le passage se planifie autour des entrées et sorties des résidents. Si certaines places doivent être libérées, convenez du message à communiquer et du moment où les véhicules peuvent être déplacés. Dans un parking qui reste ouvert, répartissez le travail en zones et confirmez avec le syndic les voies qui doivent rester praticables. La remise en circulation d’un secteur dépend du contrôle du sol et des consignes prévues pour le balisage.',
        'Pour un niveau en sous-sol, signalez les contraintes de ventilation, de visibilité, de pente, de bruit et de recharge du matériel. Définissez le point de rencontre et le chemin qui permet d’acheminer les accessoires sans bloquer un accès. Pour les halls et les escaliers, vérifiez s’il existe une seconde entrée et quand les résidents ou la sécurité peuvent être prévenus d’un passage humide.'
      ]],
      ['Fixer les fréquences par secteur plutôt que par bâtiment', [
        'Les surfaces d’entrée reçoivent davantage de poussière au quotidien que des paliers peu empruntés. Le parking peut demander un passage mécanisé ponctuel, avec un entretien différent autour des ascenseurs, des portes et des circulations. Pour une résidence avec jardin, précisez si les chemins extérieurs, les tapis d’entrée et les garde-corps doivent être inclus. Ces tâches sont plus faciles à suivre si elles sont écrites avec leurs fréquences respectives.',
        'Le syndic peut distinguer le passage courant des reprises de marbre, du lavage des vitrages en hauteur ou d’une remise en état après travaux. Indiquez qui gère la sortie des conteneurs et quelles surfaces du local poubelles figurent au devis. Pour une copropriété qui partage des espaces avec un commerce, convenez d’un circuit qui laisse les livraisons possibles pendant les créneaux d’entretien.'
      ]],
      ['Contrôler le passage et comparer les devis de syndic', [
        'Le contrôle porte sur les allées, les rampes et les surfaces prévues au devis, puis sur les halls et paliers s’ils font partie du programme. Une fiche relève les accès restés fermés, les places occupées et les zones qui doivent encore sécher. Indiquer les traversées à protéger et le contact de réouverture permet au syndic de savoir quand rétablir la circulation ou prévenir les occupants.',
        'Pour obtenir un devis utile, transmettez la superficie par niveau, le nombre d’entrées et la fréquence souhaitée. Joignez des photos de la rampe, du sol et des traces à examiner. Comparez ensuite le nombre de passages, le matériel prévu, le balisage et les modalités d’accès. Ce niveau de détail est particulièrement utile quand le conseil syndical doit expliquer le périmètre aux copropriétaires avant la validation.'
      ]],
      ['Préparer les interventions saisonnières', [
        'Repérez les périodes où les seuils se chargent de sable ou de poussière, puis les dates où des déménagements ou des travaux gênent les circulations. Pour un parking utilisé par plusieurs immeubles, désignez un contact par entrée et convenez d’un préavis commun. Un plan mis à jour après un changement de portail ou de marquage évite de garder d’anciens itinéraires. Il aide aussi à identifier rapidement les zones qui peuvent être nettoyées lors d’un prochain passage.'
      ]]
    ],
    faqs: [
      { q: 'Faut-il vider tout le parking avant le passage ?', a: 'Selon la configuration, un découpage par niveaux ou zones est possible. Le syndic indique les voies à maintenir ouvertes et les places à libérer avant le passage.' },
      { q: 'Peut-on ajouter les halls et les escaliers au devis du parking ?', a: 'Oui. Listez les entrées, paliers, rampes, escaliers et vitrages à inclure, ainsi que les fréquences souhaitées pour chaque espace.' },
      { q: 'Peut-on enlever les traces d’huile anciennes sur le béton ?', a: 'Signalez leur étendue et fournissez des photos. Le résultat dépend du support et de la profondeur des traces. Un essai peut préciser le traitement et le rendu à attendre.' },
      { q: 'Comment demander un devis syndic à Casablanca ?', a: 'Indiquez les surfaces, le nombre de niveaux, les consignes de la résidence et les zones à garder accessibles. Précisez le contact qui valide le passage.' }
    ]
  },
  {
    slug: 'nettoyage-hotels-restaurants-cafes-chr',
    heading: 'Nettoyage de restaurants, cafés et hôtels (CHR) à Casablanca',
    description: 'Hygiène des cuisines, dégraissage inox, salles de restaurant, banquettes et chambres d’hôtel à Casablanca. Tarifs dès 450 DH et devis gratuit 7j/7.',
    related: ['nettoyage-de-commerces', 'canapes-tapis-moquettes', 'nettoyage-de-vitres'],
    sections: [
      ['Respecter les circuits cuisine, salle et sanitaires', [
        'Dans un restaurant à Gauthier, au Maârif ou sur la Corniche d’Aïn Diab, l’entretien quotidien exige une séparation stricte des microfibres entre les postes alimentaires, les tables en salle et les sanitaires clients. EMAS Nettoyage applique un code couleur clair et des détergents dégraissants adaptés aux inox, plans de travail et sols antidérapants.',
        'Pour les hôtels et résidences hôtelières du centre-ville ou de la Marina, les plages de passage sont calées entre les départs et arrivées ou tôt le matin pour les halls, ascenseurs et salles de petit-déjeuner.'
      ]],
      ['Dégraissage approfondi et banquettes de salle', [
        'Les sols carrelés et joints de cuisine accumulent les graisses de cuisson. Un passage régulier à la vapeur ou à la monobrosse neutralise les dépôts glissants sans bloquer le service du lendemain. En salle, les banquettes et tapis exposés aux taches de café ou de boissons sont traités par injection-extraction avec temps de séchage programmé.'
      ]]
    ],
    faqs: [
      { q: 'Intervenez-vous après fermeture de restaurant ou tôt le matin ?', a: 'Oui. Nos équipes CHR interviennent 7j/7 avant l’ouverture ou après le dernier service selon les contraintes d’exploitation de votre établissement.' },
      { q: 'Les banquettes et chaises en tissu sont-elles traitées sur place ?', a: 'Oui, par injection-extraction contrôlée sur un créneau permettant le séchage complet avant la réouverture de la salle.' },
      { q: 'Quel tarif prévoir pour un restaurant ou un café à Casablanca ?', a: 'Les prestations démarrent à partir de 450 DH (ou à partir de 12 DH / m²) selon le nombre de zones, l’encrassement et la fréquence.' },
      { q: 'Proposez-vous des contrats hebdomadaires ou mensuels CHR ?', a: 'Oui, avec fiches de passage signées et cahier des charges adapté aux contrôles d’hygiène du site.' }
    ]
  },
  {
    slug: 'poncage-cristallisation-marbre-zellige',
    heading: 'Ponçage et cristallisation de marbre et zellige à Casablanca',
    description: 'Ponçage diamanté, rebouchage joints et cristallisation de marbre, granit et terrazzo à Casablanca. Brillance miroir dès 600 DH ou 55 DH/m².',
    related: ['traitement-cristallisation-des-sols', 'grand-menage', 'nettoyage-fin-de-chantier'],
    sections: [
      ['Distinguer cristallisation simple et ponçage diamanté', [
        'Lorsqu’un marbre est simplement terne sans rayures profondes ni désaffleurement, une cristallisation mécano-chimique permet de raviver la brillance naturelle tout en durcissant la surface. En revanche, après un chantier ou sur un marbre marqué par les talons et chocs à Anfa, Californie ou Bouskoura, un ponçage multi-passes aux disques diamantés s’impose avant le lustrage.',
        'Chaque intervention débute par l’identification de la pierre (Crème Marfil, Botticino, Carrare, Granit, Terrazzo ou Zellige), suivie d’un essai sur une zone discrète.'
      ]],
      ['Protection des plinthes et finition sans cire glissante', [
        'Les plinthes en bois, bas de portes et menuiseries aluminium sont protégés avant tout passage humide. La cristallisation EMAS scelle les pores de la pierre par réaction thermo-chimique durable sans déposer de cire filmogène qui jaunit ou glisse.'
      ]]
    ],
    faqs: [
      { q: 'Quel est le tarif indicatif du ponçage et cristallisation au m² ?', a: 'La prestation démarre à partir de 600 DH par intervention (à partir de 45 DH / m² en cristallisation et à partir de 55 DH / m² en ponçage progressif selon l’état du marbre).' },
      { q: 'Combien de temps dure le traitement d’un salon de 80 m² ?', a: 'Une simple cristallisation dure une journée, tandis qu’un ponçage complet multi-grains peut nécessiter 1 à 2 jours.' },
      { q: 'Le marbre devient-il glissant après cristallisation ?', a: 'Non. Contrairement aux cires synthétiques, la cristallisation minéralise le calcaire de la pierre tout en conservant l’adhérence d’origine.' },
      { q: 'Faut-il vider la pièce avant votre arrivée ?', a: 'Oui, les meubles doivent être déplacés ou regroupés pour permettre le passage complet de la monobrosse et éviter les démarcations.' }
    ]
  },
  {
    slug: 'nettoyage-panneaux-solaires-parcs-industriels',
    heading: 'Nettoyage de centrales solaires et toitures B2B au Maroc',
    description: 'Lavage de panneaux photovoltaïques sur usines, entrepôts et parcs solaires au Maroc à l’eau déminéralisée. Devis B2B dès 900 DH.',
    related: ['nettoyage-panneaux-solaires', 'nettoyage-industriel', 'nettoyage-vitres-en-hauteur-nacelle'],
    sections: [
      ['Protéger le rendement kWh des sites industriels', [
        'Autour des zones industrielles d’Aïn Sebaâ, Sidi Bernoussi, Nouaceur, Berrechid ou Settat, la combinaison des poussières fines et de la rosée matinale forme une croûte opaque sur les modules solaires. Un nettoyage périodique rétablit la captation lumineuse sans rayer le verre antireflet.',
        'L’intervention s’effectue exclusivement hors fort ensoleillement (tôt le matin ou en fin de journée) avec de l’eau pure déminéralisée à zéro calcaire.'
      ]],
      ['Sécurité en toiture et organisation par rangées', [
        'Nos agents respectent les accès toiture, lignes de vie et chemins de câbles communiqués par le responsable HSE du site. Un rapport photo par travée peut être remis après chaque campagne d’entretien.'
      ]]
    ],
    faqs: [
      { q: 'Pourquoi utiliser uniquement de l’eau déminéralisée ?', a: 'L’eau du réseau laisse des traces blanches de calcaire qui réduisent le rendement du module et finissent par attaquer le traitement antireflet du verre.' },
      { q: 'Quel est le tarif indicatif pour une toiture solaire d’usine ?', a: 'Les campagnes B2B démarrent à partir de 900 DH (ou à partir de 18 DH / m² selon le nombre de modules, l’inclinaison et l’accès toiture).' },
      { q: 'À quelle fréquence nettoyer des panneaux dans une zone industrielle ?', a: 'En milieu industriel ou proche du littoral marocain, 2 à 4 passages par an sont généralement recommandés selon l’empoussièrement observé.' },
      { q: 'Utilisez-vous du karcher haute pression ?', a: 'Jamais. La haute pression risque d’endommager les joints d’étanchéité et micro-cellules. Nous travaillons à basse pression avec brosses souples dédiées.' }
    ]
  },
  {
    slug: 'nettoyage-urgence-diogene-insalubre',
    heading: 'Nettoyage de logements très encombrés ou insalubres à Casablanca',
    description: 'Tri encadré, débarras, nettoyage profond et désinfection de logements insalubres ou Diogène à Casablanca. Discrétion totale dès 1 200 DH.',
    related: ['grand-menage', 'nettoyage-fin-de-bail-etat-des-lieux', 'canapes-tapis-moquettes'],
    sections: [
      ['Approche discrète, structurée et sans jugement', [
        'Qu’il s’agisse d’une remise en état pour famille, notaire ou propriétaire bailleur au Maârif, à Hay Hassani ou à Mohammedia, EMAS Nettoyage intervient avec tact et confidentialité. Les documents, souvenirs et objets personnels signalés sont mis de côté avant toute opération.',
        'Un repérage initial permet de définir le volume à évacuer, les accès immeuble et les pièces à traiter en priorité.'
      ]],
      ['Remise en propreté, dégraissage et assainissement', [
        'Une fois les surfaces dégagées, les équipes procèdent au grattoyage des salissures incrustées, à l’aspiration HEPA, au lavage à haute température des cuisines et sanitaires et à la désodorisation complète afin de rendre le logement sain et réhabitable.'
      ]]
    ],
    faqs: [
      { q: 'L’intervention se fait-elle dans la discrétion vis-à-vis du voisinage ?', a: 'Oui. Nos agents opèrent en horaires convenus, sans signe ostentatoire, avec respect des parties communes et du règlement de copropriété.' },
      { q: 'Quel tarif prévoir pour un logement insalubre ou Diogène ?', a: 'Les interventions débutent à partir de 1 200 DH (ou à partir de 30 DH / m²) selon le degré d’encombrement et la nécessité éventuelle de bennes ou débarras.' },
      { q: 'Combien de temps dure la remise en état d’un appartement ?', a: 'De 1 à 3 jours selon la surface, le volume de tri demandé et l’état des sanitaires et cuisines.' },
      { q: 'Pouvez-vous intervenir pour des héritiers qui ne sont pas sur place ?', a: 'Oui, après accord écrit et remise des clés par un mandataire ou gardien, avec compte rendu photo complet avant et après nettoyage.' }
    ]
  }
];

const metadata = new Map(specializedServiceCatalog.map((item) => [item.slug, item]));
export const specializedServices = bodies.map((body) => ({ ...metadata.get(body.slug), ...body }));
