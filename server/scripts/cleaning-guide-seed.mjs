import { guideCatalog } from '../../client/src/data/guideCatalog.js';

const bodies = [
  {
    slug: 'societe-de-nettoyage-vs-femme-de-menage-comparatif',
    intro: 'Une aide ménagère convient souvent à l’entretien régulier d’un logement. Une société de nettoyage devient pertinente quand plusieurs pièces doivent être traitées le même jour, que le chantier demande des machines ou que le résultat doit être contrôlé à une date précise. À Casablanca, le bon choix dépend surtout des tâches à accomplir, de l’accès et de ce qui est prévu dans le devis.',
    comparison: {
      heading: 'Quel budget et quels services comparer pour le ménage à Casablanca ?',
      headers: ['Critère', 'Ménage à domicile', 'Société de nettoyage'],
      rows: [
        ['Budget de départ', { slug: 'femme-de-menage' }, { slug: 'grand-menage' }],
        ['Matériel et produits', 'À convenir selon la formule et les équipements disponibles au domicile.', 'Machines, accessoires et consommables à faire préciser par prestation.'],
        ['Assurance et dommages', 'Demandez qui organise l’intervention et quelle couverture s’applique.', 'Demandez une attestation de responsabilité civile couvrant les tâches prévues.'],
        ['Résultat à contrôler', 'Tâches prioritaires réalisées pendant le passage convenu.', 'Pièces et opérations définies au devis, avec vérification lors de la restitution.'],
        ['Situations courantes', 'Sols, poussière, sanitaires et entretien courant planifié.', 'Grand ménage, textiles, vitres techniques et remise en état.']
      ]
    },
    sections: [
      {
        title: 'Choisir selon le travail à faire chez vous',
        paragraphs: [
          'Pour un appartement occupé au Maârif, vous cherchez peut-être un passage hebdomadaire avec une routine stable. Les tâches à reprendre sont alors faciles à lister : sols du séjour, salle de bains, poussière sur les meubles dégagés et cuisine en fin de passage. Un créneau régulier permet de garder les mêmes priorités, de préparer la clé et de signaler les tâches occasionnelles. Si vous souhaitez alterner des pièces d’une semaine à l’autre, écrivez ce qui doit rester systématique et ce qui varie selon l’usage.',
          'Dans une villa de Bouskoura, le besoin peut être différent le mois d’un emménagement. Le nettoyage peut réunir plusieurs niveaux, de grandes baies, des sanitaires et des placards à vider. L’enjeu est alors d’ordonner les tâches, de vérifier l’accès extérieur et de remettre les pièces prêtes pour les déménageurs. Demandez un devis pour ce passage complet et choisissez ensuite une fréquence plus légère si le logement doit être entretenu à l’année.'
        ],
        links: [['Ménage à domicile à Casablanca', '/services/femme-de-menage'], ['Prestations de nettoyage à Bouskoura', '/zones/bouskoura']]
      },
      {
        title: 'Comparer un budget sur le même périmètre',
        paragraphs: [
          'Une séance de ménage peut être organisée selon un temps réservé. Dans ce cas, demandez quelles tâches peuvent être traitées pendant le passage et désignez celles qui passent en premier. Un grand ménage peut être estimé par surface ou par lot de tâches. La présence d’éléments à nettoyer en profondeur, de résidus ou d’un accès restreint modifie le travail. Les repères du tableau correspondent à des situations différentes. Pour comparer deux propositions, donnez aux deux prestataires la même liste de pièces et les mêmes horaires.',
          'Une comparaison devient plus utile quand elle précise la fréquence. Si une visite ponctuelle remet le logement en état, l’entretien courant des semaines suivantes peut être organisé avec une autre liste de tâches. Vérifiez qui apporte les consommables, quels équipements sont disponibles au domicile et ce qui se passe si une pièce reste fermée. Un budget de départ s’interprète toujours avec la surface, le périmètre et les contraintes de déplacement indiqués lors de la demande.'
        ]
      },
      {
        title: 'Savoir quand le matériel spécialisé change la prestation',
        paragraphs: [
          'Dans un logement, l’aspirateur, les microfibres et le matériel de lavage courant permettent d’entretenir des surfaces déjà suivies. Les tapis, sièges et canapés demandent parfois un injecteur-extracteur et un produit compatible avec les fibres. Avant de retenir une méthode humide, indiquez les étiquettes d’entretien, les produits déjà utilisés sur les taches et la possibilité d’aérer la pièce. Le séchage doit aussi être pris en compte si les occupants doivent réutiliser le salon le jour même.',
          'Pour les vitres, distinguez les deux faces, les ouvrants fixes et les rails. Une baie accessible depuis un jardin peut figurer dans un grand ménage tandis qu’une façade en hauteur demande une évaluation distincte de l’accès. Un sol en marbre terni, un parquet marqué et un carrelage encrassé appellent aussi des méthodes différentes. Ajoutez des photos et précisez si vous cherchez l’entretien courant ou une remise en état de la finition.'
        ],
        links: [['Nettoyage de canapés, tapis et moquettes', '/services/canapes-tapis-moquettes'], ['Lavage des vitres et façades', '/services/nettoyage-de-vitres']]
      },
      {
        title: 'Vérifier l’assurance, l’accès et la continuité',
        paragraphs: [
          'Avant de confier les clés, identifiez la personne qui organise le passage et celle qui peut répondre si un objet ou une surface est endommagé. Demandez si une assurance couvre le type de prestation et les biens concernés, et comment déclarer un incident. Une attestation se lit avec son activité couverte et sa période de validité. Pour un logement en résidence, relevez aussi la procédure d’accès, le nom du gardien et les consignes pour les personnes extérieures.',
          'Pour une formule régulière, demandez comment le prestataire traite les absences et les changements de créneau. Si vous souhaitez garder la même personne, indiquez-le dès le départ. Pour une équipe en grand ménage, fixez plutôt un référent qui connaît le devis et peut suivre les priorités de chaque étage. Donnez le contact qui ouvre le logement et précisez si les clés doivent être rendues à un tiers ou au syndic après le contrôle.'
        ]
      },
      {
        title: 'Préparer un exemple de demande selon votre quartier',
        paragraphs: [
          'À Racine, un appartement occupé peut nécessiter un passage entre deux rendez-vous. Précisez l’étage, l’ascenseur et les pièces à traiter dans l’ordre. Si vous voulez inclure le balcon, indiquez l’accès et le type de revêtement. À Dar Bouazza, une résidence de vacances peut demander un grand ménage avec reprise des rails et des surfaces exposées au sable. Signalez l’heure d’arrivée des occupants et les pièces qui doivent être utilisables en premier.',
          'Pour une remise de clés, communiquez l’heure de sortie des meubles et la disponibilité du logement. Un passage avant état des lieux peut inclure des appareils, des placards vides ou une vérification de vitrages que vous n’incluriez pas dans un entretien périodique. Pour un bureau utilisé au quotidien à Sidi Maârouf, détaillez les postes dégagés et les consignes d’accès. Chaque adresse gagne à avoir un contact, une liste de tâches et des photos prises dans les zones qui déterminent le besoin.'
        ],
        links: [['Nettoyage à Racine', '/zones/racine'], ['Nettoyage à Dar Bouazza', '/zones/dar-bouazza'], ['Nettoyage avant état des lieux', '/services/nettoyage-fin-de-bail-etat-des-lieux']]
      },
      {
        title: 'Définir le contrôle avant le premier passage',
        paragraphs: [
          'Établissez une liste courte à vérifier ensemble. Pour l’entretien courant, elle peut préciser les tâches prévues chaque fois, les accessoires à utiliser et la façon de signaler une demande particulière. Pour un grand ménage, ajoutez les pièces, les surfaces fragiles, les tâches à réaliser en option et l’heure à laquelle les lieux doivent être restitués. Si quelqu’un prend la relève, donnez-lui les mêmes éléments et l’ordre des priorités.',
          'Au premier échange, expliquez ce qui doit être prêt à la fin et quelles tâches peuvent attendre un autre créneau. Un passage courant peut suffire pour reprendre la cuisine et les sanitaires chaque semaine. Un devis détaillé s’avère plus adapté quand le projet combine des textiles, des vitres, une échéance et plusieurs étages. Après contrôle, notez les points à reprendre lors du prochain passage et communiquez-les au même interlocuteur pour garder une organisation cohérente.'
        ],
        links: [['Grand ménage et remise en état', '/services/grand-menage']]
      },
      {
        title: 'Combiner un grand ménage et un entretien régulier',
        paragraphs: [
          'Vous pouvez prévoir un grand ménage après l’emménagement, puis organiser des passages réguliers consacrés aux tâches récurrentes. Conservez la liste des surfaces fragiles et les consignes qui ont fonctionné lors du premier passage. Demandez un devis distinct si vous ajoutez un tapis, des fenêtres difficiles d’accès ou une pièce rénovée. Vous pourrez suivre le budget courant et convenir d’un créneau adapté pour ces besoins ponctuels.'
        ]
      }
    ],
    references: [
      ['Catalogue et repères tarifaires EMAS Nettoyage Casablanca', '/services/femme-de-menage']
    ]
  },
  {
    slug: 'comment-choisir-societe-nettoyage-professionnelle',
    intro: 'Pour choisir une société de nettoyage à Casablanca, donnez le même cahier des charges à chaque prestataire. Comparez les surfaces réellement traitées, les horaires, le matériel et le contrôle après passage. Une proposition utile doit vous permettre d’identifier qui intervient, ce que l’équipe doit livrer et la personne à contacter si une tâche reste à reprendre.',
    comparison: {
      heading: 'Que comparer dans un devis de nettoyage professionnel ?',
      headers: ['Situation', 'Point à confirmer dans le devis', 'Repère indicatif'],
      rows: [
        ['Petit bureau, passage ponctuel', 'Postes accessibles, cuisine, sanitaires et horaires.', { slug: 'nettoyage-de-bureaux' }],
        ['Commerce ou showroom', 'Vitrine, sols, accès livraisons et matériel.', { slug: 'nettoyage-de-commerces' }],
        ['Parties communes de copropriété', 'Halls, paliers, ascenseurs et fréquence par secteur.', { slug: 'nettoyage-parties-communes' }],
        ['Remise en état après travaux', 'Résidus, revêtements et date de remise des clés.', { slug: 'nettoyage-fin-de-chantier' }]
      ]
    },
    sections: [
      {
        title: 'Commencer par un inventaire exploitable',
        paragraphs: [
          'Pour des bureaux, additionner la surface est utile, mais cette donnée ne décrit pas les postes occupés, le nombre de sanitaires ou la présence de moquette. Faites un inventaire des zones et indiquez le revêtement, l’accès et les tâches attendues. Une salle de réunion vidée chaque soir et un plateau d’assistance ouvert tard n’ont pas le même créneau. Pour un immeuble à Casa Finance City, renseignez le bâtiment, l’étage, les badges et l’usage éventuel du monte-charge.',
          'Dans un showroom, séparez la salle de vente des réserves, des vitrines et du chemin emprunté lors des livraisons. Dans une résidence, distinguez le hall, les paliers et les espaces privatifs. Si des travaux se poursuivent dans une partie du site, indiquez quelles pièces sont terminées et quand les protections peuvent être retirées. Le prestataire peut ainsi prévoir les accessoires et reconnaître les tâches qui exigent un accès ou un créneau distinct.'
        ],
        links: [['Nettoyage de bureaux à Casa Finance City', '/services/nettoyage-de-bureaux/cfc'], ['Prestations à Sidi Maârouf', '/zones/sidi-maarouf']]
      },
      {
        title: 'Demander des preuves adaptées à la prestation',
        paragraphs: [
          'Identifiez l’entreprise qui s’engage sur le devis, qui encadre le personnel et qui intervient réellement. Une attestation d’assurance peut être utile si la mission prévoit la manipulation de matériel dans un local occupé, le travail à proximité d’équipements ou l’accès à des surfaces sensibles. Demandez quels travaux la couverture vise et qui prévenir en cas de dommage. Pour une intervention à risque, faites préciser les compétences attendues et la personne qui valide le repérage.',
          'Les références sont plus utiles lorsqu’elles correspondent à votre contexte. Demandez un exemple de cahier des charges ou de compte rendu sur un type de bâtiment comparable. Une photo de sol brillant ne décrit ni le temps de séchage, ni le traitement des angles, ni l’état initial. Pour une clinique ou un site industriel, cherchez surtout une manière claire de coordonner l’entretien avec le référent du site, les autorisations et les espaces qui restent en activité.'
        ],
        links: [['Nettoyage de cabinets médicaux et cliniques', '/services/nettoyage-et-desinfection-cabinets-medicaux-cliniques'], ['Nettoyage industriel à Aïn Sebaâ', '/services/nettoyage-industriel/ain-sebaa']]
      },
      {
        title: 'Vérifier les produits, les machines et les conditions d’accès',
        paragraphs: [
          'Le matériel doit correspondre au sol et à ce que l’équipe peut atteindre. Une autolaveuse peut convenir à un dallage dégagé, tandis qu’un petit bureau meublé nécessite des outils plus maniables. Une vitrine au niveau de la rue et une façade avec des vitrages fixes doivent être repérées séparément. Identifiez les films, les revêtements sensibles et les produits déjà appliqués. Si un test sur une zone discrète est prévu, demandez qui valide le rendu avant le déploiement.',
          'Sur un site qui reste ouvert, demandez comment les accès seront protégés et les circulations maintenues. Qui demande les badges, réserve une entrée de service ou informe les occupants ? Le personnel doit pouvoir déposer les équipements sans obstruer les issues ni gêner les livraisons. À Aïn Sebaâ, détaillez les zones empruntées par les véhicules. Dans un commerce du centre-ville, renseignez l’heure de réception des marchandises et les conditions imposées par le gardien ou le gestionnaire.'
        ],
        links: [['Nettoyage de vitres en hauteur', '/services/nettoyage-vitres-en-hauteur-nacelle'], ['Zones desservies à Aïn Sebaâ', '/zones/ain-sebaa']]
      },
      {
        title: 'Comparer la fréquence et les inclusions avant le budget',
        paragraphs: [
          'Mettez les devis côte à côte avec la même liste de surfaces et de tâches. Vérifiez que chacun distingue le passage ponctuel de l’entretien récurrent. Identifiez les consommables, le déplacement et les opérations qui nécessitent un accord séparé. Une proposition peut prévoir les circulations et les sanitaires chaque jour, tandis qu’une autre traite aussi des salles de réunion ou les vitrages selon un planning différent. Demandez une précision écrite lorsque ces points modifient la fréquence ou le périmètre.',
          'Pour comparer deux organisations, choisissez un cas concret. Par exemple, demandez à chacune comment elle prendrait en charge un étage resté occupé après l’heure prévue. Vous pouvez aussi demander comment elle organise un passage lorsqu’un produit est indisponible ou qu’un point d’eau doit rester fermé. Les réponses indiquent si le prestataire est capable de planifier avec votre référent, de signaler les écarts et d’éviter des changements non convenus.'
        ]
      },
      {
        title: 'Organiser le contrôle et le traitement des écarts',
        paragraphs: [
          'Avant le démarrage, convenez d’un contrôle simple avec un responsable sur place. La fiche de passage peut préciser les pièces traitées, les opérations prévues et celles qui sont restées inaccessibles. Choisissez quelques points faciles à vérifier : propreté des sols à l’entrée, sanitaires ouverts au public et zones encombrées à signaler. Si un local doit être rendu à une heure précise, notez la personne qui autorise la réouverture et la manière de communiquer si le sol reste humide.',
          'Pour un syndic, attribuez les clés et les badges à un interlocuteur clairement identifié et demandez comment coordonner les opérations qui concernent des places occupées. Pour un bureau, vérifiez que la procédure protège les documents et respecte les postes auxquels le personnel de nettoyage ne doit pas toucher. Convenez d’une revue après les premiers passages. Une adaptation du planning est plus facile lorsque les écarts sont reliés à une zone, à un horaire et à une demande précise.'
        ],
        links: [['Parkings et parties communes pour syndics', '/services/nettoyage-parking-et-parties-communes-syndic'], ['Prestations au Belvédère', '/zones/belvedere']]
      },
      {
        title: 'Compléter la demande avant de choisir une offre',
        paragraphs: [
          'Préparez l’adresse, un plan ou des photos, la liste des pièces et la fréquence souhaitée. Ajoutez les produits qui sont déjà présents, les zones fragiles, les circulations qui restent ouvertes et la date à laquelle les locaux doivent être prêts. Si vous demandez aussi des travaux sur un sol ou un nettoyage après chantier, isolez ces besoins afin que les devis présentent des prestations comparables et que le prestataire sache si une visite est nécessaire.',
          'Terminez l’échange en demandant un interlocuteur et une date pour la validation du périmètre. Pour un contrat récurrent, convenez de la procédure lorsqu’un créneau doit être déplacé. Pour une prestation ponctuelle, demandez comment l’équipe rend les locaux et signale les tâches non réalisées faute d’accès. Vous pourrez alors choisir l’organisation qui correspond le mieux aux contraintes d’exploitation du site et au résultat dont vous avez besoin.'
        ],
        links: [['Services de nettoyage pour entreprises', '/services-entreprises']]
      },
      {
        title: 'Relire les conditions de démarrage et de renouvellement',
        paragraphs: [
          'Avant de signer une formule régulière, vérifiez la durée du premier engagement, les conditions de renouvellement et le délai demandé pour changer de fréquence. Pour un site saisonnier, précisez les semaines où il reste fermé et celles où il reçoit davantage de public. Faites aussi confirmer les démarches si votre société déménage, si un étage est rendu au bailleur ou si un autre service reprend une partie du périmètre.'
        ]
      }
    ],
    references: [
      ['Prestations et cahier des charges B2B EMAS Nettoyage', '/services-entreprises']
    ]
  },
  {
    slug: 'checklist-nettoyage-fin-de-chantier-avant-reception',
    intro: 'Avant la réception d’un chantier, contrôlez les pièces une fois les travaux terminés, les protections retirées selon les consignes et le nettoyage réalisé. Cette checklist aide à planifier le passage, à séparer les résidus des défauts de travaux et à noter les points à vérifier avant la remise des clés à Casablanca et dans les communes voisines.',
    comparison: {
      heading: 'Quel nettoyage prévoir selon l’état du chantier ?',
      headers: ['Situation', 'Contrôle à prévoir', 'Repère indicatif'],
      rows: [
        ['Nettoyage après chantier sur site accessible', 'Sols, plinthes, poussières, vitrages et appareils prévus au devis.', { slug: 'nettoyage-fin-de-chantier' }],
        ['Surface à traiter en fin de chantier', 'Revêtement, résidus et minimum de passage applicable.', { slug: 'nettoyage-fin-de-chantier', perSquareMetre: true }],
        ['Vitrages et encadrements accessibles', 'Nombre de faces, films, joints et nature des projections.', { slug: 'nettoyage-de-vitres' }],
        ['Remise en état de sol en marbre', 'Essai de compatibilité et traitement du support à confirmer.', { slug: 'traitement-cristallisation-des-sols' }]
      ]
    },
    sections: [
      {
        title: 'Confirmer que le chantier est prêt pour le nettoyage final',
        paragraphs: [
          'Vérifiez la date à laquelle les entreprises libèrent les pièces. Si des découpes, des reprises de plâtre ou de peinture doivent encore être réalisées, notez où et quand elles sont prévues. Un seul passage final est difficile à valider lorsqu’un lot produit de nouvelles poussières après le lavage du sol. Convenez du retrait des protections avec le responsable du chantier et identifiez leur circuit d’évacuation. Les pièces à rendre en premier peuvent être distinguées si la livraison se fait par étage.',
          'Vérifiez la disponibilité de l’eau et de l’électricité, les conditions d’accueil de l’équipe et l’itinéraire du matériel. Pour une villa neuve à Bouskoura, précisez le portail, l’accès au jardin et les niveaux qui doivent être prêts pour le déménagement. À Casa Anfa, une livraison par lots peut demander des autorisations par bâtiment et un créneau pour le monte-charge. Indiquez la date de réception et le temps disponible entre le nettoyage et la visite.'
        ],
        links: [['Nettoyage de fin de chantier à Bouskoura', '/services/nettoyage-fin-de-chantier/bouskoura'], ['Zone de Casa Anfa', '/zones/casa-anfa']]
      },
      {
        title: 'Distinguer déchets, poussières et résidus adhérents',
        paragraphs: [
          'Avant le passage de nettoyage, relevez les gravats, emballages et chutes à retirer. Confirmez avec l’entreprise de travaux qui se charge de ces déchets et des protections. Les poussières déposées sur les plinthes, les traces de colle ou de ciment et les dépôts sur les fenêtres constituent d’autres tâches. Identifiez-les par pièce et par support. Pour des résidus inhabituels ou des matériaux suspects, faites vérifier le risque et la filière appropriée avant de demander un nettoyage courant.',
          'Les dépôts visibles se décrivent plus facilement avec une photo d’ensemble et une photo rapprochée. Cette précision aide à préparer un test sur une zone discrète quand le support est fragile. Un carrelage émaillé, un bois huilé et une pierre naturelle ne se traitent pas avec la même méthode. Demandez que les finitions, protections restantes et surfaces à examiner soient précisées au devis. Si une intervention relève d’un autre métier, notez-la séparément dans la liste de réception.'
        ]
      },
      {
        title: 'Inspecter les vitrages, rails et encadrements',
        paragraphs: [
          'Repérez les baies à deux faces, les panneaux fixes et les éléments à hauteur difficile d’accès. Indiquez les films présents, les joints récents et les résidus de pose. Les vitrages avec adhésifs ou projections doivent être examinés avant de choisir les accessoires. Les poussières accumulées dans les rails peuvent se redéposer sur les surfaces si elles restent en place. Ajoutez au périmètre les poignées et les encadrements lorsque leur finition doit être contrôlée lors de la visite.',
          'Vérifiez le rendu sous plusieurs angles et à la lumière naturelle si les conditions le permettent. Une trace superficielle se distingue plus facilement d’une rayure ou d’un éclat lorsque le support est propre et sec. Pour un immeuble de Sidi Maârouf, signalez les vitrages qui donnent sur une façade non accessible depuis l’intérieur. L’organisation du lavage peut dépendre de la place au sol, de la météo et de la validation des accès avec le gestionnaire.'
        ],
        links: [['Lavage des vitrages accessibles', '/services/nettoyage-de-vitres'], ['Nettoyage de vitres en hauteur avec nacelle', '/services/nettoyage-vitres-en-hauteur-nacelle'], ['Zone de Sidi Maârouf', '/zones/sidi-maarouf']]
      },
      {
        title: 'Contrôler les pièces avec la même grille',
        paragraphs: [
          'Dans chaque pièce, vérifiez les surfaces hautes accessibles, les portes, les plinthes puis les sols et les angles. Dans la cuisine, précisez si les rangements sont vides et si leurs surfaces intérieures sont prévues. Dans les sanitaires, contrôlez les résidus visibles sur les parois et autour des équipements. Les surfaces à conserver sous protection, les joints à laisser sécher et les éléments posés très récemment doivent rester repérés pendant le passage.',
          'Pour un plateau de bureaux ou un commerce, ajoutez les circulations, les réserves et les salles dont le sol change de revêtement. Dans une villa, inspectez les marches, les paliers et les annexes qui ne communiquent pas directement avec les pièces de vie. Pour une terrasse à Dar Bouazza, distinguez les dépôts de sable des résidus adhérents de la rénovation. Conservez la liste par zone pour que le responsable sache où revenir si un point ne peut être contrôlé le même jour.'
        ],
        links: [['Prestations de nettoyage à Dar Bouazza', '/zones/dar-bouazza']]
      },
      {
        title: 'Documenter les écarts avant de remettre les clés',
        paragraphs: [
          'Effectuez la dernière visite avec la personne qui connaît le périmètre du devis. Notez la pièce, la surface, la remarque et l’interlocuteur concerné. Une trace de poussière peut être reprise par l’équipe de nettoyage. Une rayure, un joint défectueux ou une infiltration demande un échange avec l’entreprise chargée des travaux. Les remarques de propreté et les éventuelles réserves de réception ont des responsables et des suites différents. Vérifiez la procédure qui figure dans les documents du chantier.',
          'Pour les éléments non contrôlés, indiquez le motif : pièce fermée, protection maintenue sur demande, sol encore humide ou accès en hauteur non validé. Si un nettoyage complémentaire est nécessaire, précisez le point à traiter et le délai. Pour une livraison programmée le lendemain, confirmez aussi qui peut rouvrir le site. Une photo d’ensemble accompagnée de l’emplacement exact est utile pour transmettre une reprise sans perdre le contexte.'
        ]
      },
      {
        title: 'Envoyer la checklist avec la demande de devis',
        paragraphs: [
          'Joignez l’adresse, le nombre de niveaux, les surfaces et la date de remise des clés. Indiquez les pièces déjà libérées, les éventuelles contraintes de déplacement et l’état des sols, des joints et des vitrages. Des photos des marques principales permettent de préparer le matériel à envisager. Si l’intervention doit être fractionnée, donnez le planning de chaque lot et le contact qui peut confirmer la disponibilité des lieux le jour du passage.',
          'Lors de la comparaison des devis, vérifiez les mêmes opérations et les mêmes zones. Un lavage courant, un traitement spécialisé du marbre et le retrait de résidus sur une verrière font appel à des méthodes et à des accès différents. Demandez une description du périmètre et du contrôle prévu. Notez enfin la personne qui valide la fin du nettoyage et la procédure à suivre si d’autres travaux salissent de nouveau une surface déjà rendue.'
        ],
        links: [['Remise en état après construction ou rénovation', '/services/nettoyage-fin-de-chantier'], ['Rénovation et cristallisation du marbre', '/services/traitement-cristallisation-des-sols']]
      },
      {
        title: 'Reprendre la checklist au moment de la visite',
        paragraphs: [
          'Commencez la visite dans les pièces qui doivent être rendues en priorité. Laissez une colonne pour indiquer ce qui est conforme, ce qui doit être repris et ce qui reste à vérifier avec une autre entreprise. Si le contrôle est réparti sur plusieurs dates, identifiez le niveau et le responsable sur chaque fiche. Cela permet de transmettre les remarques sans rouvrir des zones déjà validées.'
        ]
      }
    ],
    checklist: [
      'Confirmer la fin des travaux et le retrait des protections avec le responsable de chantier.',
      'Désigner les pièces à rendre en premier et confirmer les accès, l’eau et l’électricité.',
      'Repérer les gravats, dépôts adhérents et finitions qui demandent une méthode distincte.',
      'Vérifier les deux faces des vitrages accessibles, puis les rails et les encadrements.',
      'Inspecter les plinthes, angles, sols, rangements et sanitaires compris au devis.',
      'Consigner les écarts par pièce et confirmer qui valide la restitution.'
    ],
    references: [
      ['Fondation nationale des musées, exemple de cahier des prescriptions sur le nettoyage final et la réception', 'https://fnm.ma/wp-content/uploads/2024/01/Cahier-des-prescriptions-speciales-COOP-002-2024-FNM.pdf#page=26']
    ]
  },
  {
    slug: 'prix-cristallisation-poncage-marbre-casablanca',
    intro: 'À Casablanca, redonner un éclat miroir à un sol en marbre, granito ou zellige demande d’abord d’évaluer l’état de la pierre. Une simple perte de brillance se corrige souvent par cristallisation, tandis que les rayures profondes et désaffleurements imposent un ponçage diamanté progressif avant le lustrage.',
    comparison: {
      heading: 'Tarifs indicatifs pour la rénovation des sols à Casablanca',
      headers: ['Intervention', 'Surface et état concernés', 'Repère indicatif'],
      rows: [
        ['Cristallisation de marbre (forfait minimal)', 'Séjour, entrée ou hall accessible sans rayures profondes.', { slug: 'traitement-cristallisation-des-sols' }],
        ['Cristallisation au m²', 'Marbre Crème Marfil, Botticino, Carrare ou granito.', { slug: 'traitement-cristallisation-des-sols', perSquareMetre: true }],
        ['Ponçage diamanté complet (forfait minimal)', 'Sols rayés, tachés à l’acide ou marqués après chantier.', { slug: 'poncage-cristallisation-marbre-zellige' }],
        ['Ponçage + cristallisation au m²', 'Décapage multi-grains et finition miroir sans cire.', { slug: 'poncage-cristallisation-marbre-zellige', perSquareMetre: true }]
      ]
    },
    sections: [
      {
        title: 'Ce qui fait varier le tarif du ponçage au m²',
        paragraphs: [
          'La nature de la pierre influence directement le temps de passage : un marbre foncé type Nero Marquina ou un granit très dur exige plus de passes diamantées qu’un marbre beige tendre. Le nombre de pièces à vider, la largeur des plinthes et l’éventuel rebouchage des joints à la résine complètent le devis.',
          'Dans les villas d’Anfa, Californie ou de l’Oasis, les grandes réceptions permettent un passage régulier à la monobrosse lourde, alors qu’un appartement au Maârif ou à Racine avec beaucoup d’angles et de seuils nécessite davantage de reprises manuelles en bordure.'
        ],
        links: [
          ['Traitement et cristallisation des sols', '/services/traitement-cristallisation-des-sols'],
          ['Ponçage et cristallisation marbre et zellige', '/services/poncage-cristallisation-marbre-zellige'],
          ['Prestations de nettoyage à Anfa', '/zones/anfa']
        ]
      },
      {
        title: 'Pourquoi éviter les cires filmogènes sur le marbre',
        paragraphs: [
          'Une cire classique dépose un film de surface qui accroche rapidement la poussière, jaunit sous le soleil des baies vitrées et rend le sol glissant en cas d’humidité. La cristallisation EMAS provoque au contraire une réaction minérale directement avec le carbonate de calcium de la pierre.',
          'Le marbre respire naturellement, retrouve une brillance profonde et conserve son adhérence d’origine. L’entretien quotidien se limite ensuite à un balayage microfibre et un détergent pH neutre.'
        ],
        links: [['Prestations à Californie', '/zones/californie'], ['Prestations dans le quartier de l’Oasis', '/zones/oasis']]
      }
    ],
    checklist: [
      'Dégager entièrement le mobilier de la pièce ou regrouper les meubles lourds.',
      'Identifier l’essence de pierre (marbre clair, foncé, granit, terrazzo ou zellige).',
      'Signaler les taches acides (citron, détartrant, vinaigre) ou rayures profondes.',
      'Prévoir un point d’eau et une prise 220V conforme pour la monobrosse.',
      'Vérifier la finition convenue sur une zone témoin sous lumière naturelle.'
    ],
    references: [
      ['Fiche service Cristallisation EMAS', '/services/traitement-cristallisation-des-sols'],
      ['Guide Ponçage Marbre & Zellige', '/services/poncage-cristallisation-marbre-zellige']
    ]
  },
  {
    slug: 'nettoyage-canape-vapeur-vs-injection-extraction',
    intro: 'Faut-il nettoyer un canapé en tissu, des chaises ou un salon marocain à la vapeur sèche ou par injection-extraction ? À Casablanca, le choix technique dépend de la matière (lin, velours, coton, synthétique, daim), de l’ancienneté des taches et de l’humidité ambiante du logement.',
    comparison: {
      heading: 'Comparatif vapeur vs injection-extraction pour textiles à Casablanca',
      headers: ['Critère', 'Vapeur seule', 'Injection-extraction EMAS'],
      rows: [
        ['Tarif indicatif de départ', 'Désinfection superficielle sans extraction.', { slug: 'canapes-tapis-moquettes' }],
        ['Élimination taches et saletés', 'Pousse parfois la saleté plus loin dans la mousse.', 'Injecte la solution puis aspire immédiatement l’eau sale et les acariens.'],
        ['Risque sur velours, lin et soie', 'Chaleur élevée pouvant déformer ou cuire certaines fibres.', 'Température maîtrisée et test de tenue des couleurs sur zone discrète.'],
        ['Temps de séchage moyen', 'Rapide en surface uniquement.', '2 à 5 heures selon ventilation (plus court grâce à l’aspiration haute dépression).']
      ]
    },
    sections: [
      {
        title: 'Pourquoi l’injection-extraction reste la référence pour les salons marocains',
        paragraphs: [
          'Les sedaris, matelas et tlamet retiennent poussières fines, sébum, boissons renversées et acariens à l’intérieur de la fibre. Contrairement à un balai vapeur domestique qui mouille sans aspirer l’eau sale en profondeur, l’injecteur-extracteur Kärcher Puzzi rince le textile à pression contrôlée puis récupère instantanément l’humidité chargée.',
          'À Dar Bouazza ou à Aïn Diab où l’air marin ralentit le séchage, cette forte capacité d’aspiration évite les odeurs d’humidité et les auréoles de séchage sur les coutures.'
        ],
        links: [
          ['Nettoyage de canapés, tapis et moquettes', '/services/canapes-tapis-moquettes'],
          ['Nettoyage textiles à Aïn Diab', '/services/canapes-tapis-moquettes/ain-diab']
        ]
      },
      {
        title: 'Quand associer vapeur haute température et extraction',
        paragraphs: [
          'La vapeur reste un allié précieux sur les zones sanitaires, plans carrelés, ou en pré-traitement ponctuel d’un matelas infesté d’acariens avant extraction. En combinant détachant enzymatique neutre, brossage mécanique souple et rinçage extracteur, les assises retrouvent souplesse et fraîcheur sans raidir le tissu.'
        ],
        links: [
          ['Nettoyage de canapés au Maârif', '/services/canapes-tapis-moquettes/maarif'],
          ['Prestations à Dar Bouazza', '/zones/dar-bouazza']
        ]
      }
    ],
    references: [
      ['Prestation Canapés, Tapis et Moquettes EMAS', '/services/canapes-tapis-moquettes']
    ]
  },
  {
    slug: 'cahier-des-charges-nettoyage-copropriete-syndic',
    intro: 'Gérer la propreté d’une résidence ou d’un immeuble d’affaires à Casablanca demande un cahier des charges clair entre le syndic et l’entreprise de nettoyage. Sans liste précise par zone et fréquence, les halls s’encrassent et les parkings sous-sol accumulent poussières et traces d’huile.',
    comparison: {
      heading: 'Repères tarifaires et fréquences pour syndics à Casablanca',
      headers: ['Zone de copropriété', 'Fréquence recommandée', 'Repère indicatif'],
      rows: [
        ['Halls, ascenseurs, boîtes aux lettres', '2 à 6 passages / semaine selon fréquentation.', { slug: 'nettoyage-parties-communes' }],
        ['Escaliers, paliers et vitrages communs', '1 à 2 passages / semaine + vitres mensuelles.', { slug: 'nettoyage-parties-communes', perSquareMetre: true }],
        ['Parking sous-sol et rampes (autolaveuse)', 'Passage mensuel, trimestriel ou ponctuel.', { slug: 'nettoyage-parking-et-parties-communes-syndic' }],
        ['Surface sous-sol au m²', 'Selon dégagement des places et présence d’huiles.', { slug: 'nettoyage-parking-et-parties-communes-syndic', perSquareMetre: true }]
      ]
    },
    sections: [
      {
        title: 'Séparer les tâches courantes du décapage mécanisé',
        paragraphs: [
          'Un immeuble au Belvédère, à Hay Hassani ou à Casa Anfa connaît un trafic intense au rez-de-chaussée mais faible aux derniers paliers. Adapter la fréquence par niveau réduit le budget mensuel tout en gardant un hall irréprochable.',
          'Les parkings sous-sol et locaux poubelles nécessitent une autolaveuse et des panneaux de balisage. Séparer ce lot du contrat hebdomadaire permet de comparer objectivement les devis soumis au conseil syndical.'
        ],
        links: [
          ['Nettoyage parking et parties communes syndic', '/services/nettoyage-parking-et-parties-communes-syndic'],
          ['Entretien des parties communes', '/services/nettoyage-parties-communes'],
          ['Prestations au Belvédère', '/zones/belvedere']
        ]
      }
    ],
    checklist: [
      'Lister le nombre exact de blocs, ascenseurs, paliers et niveaux de sous-sol.',
      'Préciser qui assure la sortie et le lavage du local poubelles.',
      'Vérifier la présence d’un point d’eau et prise électrique par sous-sol.',
      'Prévoir un affichage 48h avant le passage de l’autolaveuse au parking.',
      'Désigner un membre du conseil syndical ou gardien pour signer la fiche de passage.'
    ],
    references: [
      ['Service Syndics & Parkings EMAS', '/services/nettoyage-parking-et-parties-communes-syndic']
    ]
  },
  {
    slug: 'nettoyage-panneaux-solaires-frequence-maroc',
    intro: 'Sous le climat marocain, la poussière saharienne, les fientes d’oiseaux et les embruns salins côtiers forment rapidement un voile opaque sur les panneaux photovoltaïques. Un entretien programmé permet de préserver la production électrique sans micro-rayer le verre.',
    comparison: {
      heading: 'Repères d’entretien photovoltaïque au Maroc',
      headers: ['Type d’installation', 'Fréquence conseillée', 'Repère indicatif'],
      rows: [
        ['Toiture villa / logement (jusqu’à 20 modules)', '2 fois par an (printemps et fin d’été).', { slug: 'nettoyage-panneaux-solaires' }],
        ['Site industriel / usine / agricole', '3 à 4 campagnes / an selon poussières.', { slug: 'nettoyage-panneaux-solaires-parcs-industriels' }],
        ['Campagne au m² B2B', 'Eau pure déminéralisée sans calcaire.', { slug: 'nettoyage-panneaux-solaires-parcs-industriels', perSquareMetre: true }]
      ]
    },
    sections: [
      {
        title: 'Pourquoi proscrire le jet haute pression et l’eau calcaire',
        paragraphs: [
          'L’eau du robinet laisse des sels minéraux qui créent des zones d’ombre permanentes et peuvent générer des points chauds sur les cellules. De même, un nettoyeur haute pression risque de compromettre l’étanchéité des cadres aluminium.',
          'À Bouskoura, Dar Bouazza, Nouaceur ou Berrechid, EMAS utilise des perches télescopiques carbone équipées de brosses souples et alimentées en eau osmosée, tôt le matin avant la montée en température des vitres.'
        ],
        links: [
          ['Nettoyage de panneaux solaires particuliers', '/services/nettoyage-panneaux-solaires'],
          ['Nettoyage de centrales solaires B2B', '/services/nettoyage-panneaux-solaires-parcs-industriels'],
          ['Prestations à Nouaceur', '/zones/nouaceur']
        ]
      }
    ],
    references: [
      ['Service Panneaux Solaires EMAS', '/services/nettoyage-panneaux-solaires']
    ]
  }
];

const metadata = new Map(guideCatalog.map((item) => [item.slug, item]));
export const cleaningGuides = bodies.map((body) => ({ ...metadata.get(body.slug), ...body }));
