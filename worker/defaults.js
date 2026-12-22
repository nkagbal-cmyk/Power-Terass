// Données par défaut du site (contenu de secours et schéma du back-office).
// Chaque champ modifiable ici est aussi modifiable depuis /admin.
// Les noms d'icônes viennent de lucide-react (côté site).

export const DEFAULT_CONTENT = {
  // ---------- Entreprise ----------
  'company.name': 'Power Terass',
  'company.legalName': 'POWER TERASS',
  'company.baseline': 'Terrassement · VRD · Engins BTP',
  'company.address': 'Appt. n°6, Immeuble n°22, Lot Bourass, Avenue Tarik Ibn Ziad, Témara, Maroc',
  'company.city': 'Témara, Maroc',
  'company.directorName': 'Taoufik Ferhane',
  'company.directorRole': 'Directeur Général',
  'company.phonePrimary': '+212 661 41 28 11',
  'company.phonePrimaryHref': 'tel:+212661412811',
  'company.phoneSecondary': '+212 660 38 08 00',
  'company.phoneSecondaryHref': 'tel:+212660380800',
  'company.whatsapp': '212661412811',
  'company.email': 'contact@powerterass.ma',
  'company.website': 'www.powerterass.ma',
  'company.rc': '136743',
  'company.if': '52542146',
  'company.ice': '003097804000064',
  'company.cnss': '5249098',
  'company.patente': '27907066',
  'company.hours': 'Lun – Sam · 09h00 – 17h00',
  'company.coverage': 'Témara · Rabat · Casablanca · Zenata · Skhirat-Témara',
  'company.footerText':
    "Entreprise marocaine de terrassements généraux, VRD, réseaux et location d'engins BTP avec chauffeur. Basée à Témara, au service des promoteurs, entreprises et maîtres d'ouvrage.",

  // ---------- Recherche (SEO) : titres et descriptions par page ----------
  'seo.home.title': "Power Terass — Terrassement, VRD & location d'engins BTP au Maroc",
  'seo.home.description':
    "Entreprise marocaine de terrassement, VRD, réseaux, fouilles profondes et location d'engins BTP avec chauffeur. Basée à Témara, nous intervenons sur le Grand Casablanca et tout le Maroc.",
  'seo.services.title': 'Nos services — Terrassement, VRD, réseaux & engins | Power Terass',
  'seo.services.description':
    "Terrassements généraux, terrassement rocheux, fouilles profondes, VRD et voiries, réseaux et assainissement, fossés de protection et eaux pluviales, location d'engins avec chauffeur, démolition et ouvrages : découvrez les prestations Power Terass.",
  'seo.engins.title': 'Nos engins — Location de pelles, BRH, camions et chargeuses | Power Terass',
  'seo.engins.description':
    "Location d'engins BTP avec chauffeur : pelles hydrauliques 25–40 t CAT, Volvo et Doosan, BRH 3–4 t, camions-bennes 8x4, chargeuses et moyens topographiques.",
  'seo.realisations.title': 'Réalisations — Terrassement, VRD et location d’engins | Power Terass',
  'seo.realisations.description':
    'Découvrez les réalisations Power Terass : ZOYA Zen Hills, Blue Valley, El Mansouria et la location d’engins pour la galerie Ain Chock.',
  'seo.apropos.title': 'À propos — Power Terass, entreprise de terrassement à Témara',
  'seo.apropos.description':
    "Power Terass est une entreprise marocaine de terrassement, VRD, réseaux et location d'engins BTP basée à Témara. Découvrez notre méthode, nos engagements et nos informations légales.",
  'seo.contact.title': 'Contact & devis — Power Terass, Témara | Terrassement & VRD',
  'seo.contact.description':
    'Contactez Power Terass à Témara pour un devis de terrassement, VRD, réseaux ou une location d’engins avec chauffeur. Téléphone, WhatsApp, e-mail et adresse.',

  // ---------- Accueil : héros ----------
  'home.hero.image': '/images/hero.webp',
  'home.hero.imageAlt': 'Pose d’une conduite en acier au coucher du soleil sur un chantier Power Terass',
  'home.hero.kicker': 'Terrassement · VRD · Engins BTP',
  'home.hero.kickerPlace': 'Témara, Maroc',
  'home.hero.title1': 'On prépare le terrain.',
  'home.hero.title2': 'Vous bâtissez la suite.',
  'home.hero.lead':
    'Power Terass réalise vos terrassements généraux, voiries, réseaux et assainissement. Nous mettons aussi à votre disposition des engins BTP entretenus, avec leurs conducteurs.',
  'home.hero.ctaPrimary': 'Demander un devis',
  'home.hero.ctaSecondary': 'Voir nos réalisations',
  'home.hero.scroll': 'Découvrir',

  // ---------- Accueil : devis express ----------
  'home.quickquote.title': 'Devis express',
  'home.quickquote.subtitle': 'Réponse sous 24 h ouvrées',
  'home.quickquote.types': [
    'Terrassement général',
    'Terrassement rocheux & rippage',
    'Fouilles profondes & purges',
    'VRD & voiries',
    'Réseaux & assainissement',
    "Location d'engins avec chauffeur",
    'Démolition & fouilles',
    'Autre demande',
  ],

  // ---------- Accueil : références + présentation ----------
  'home.clients.label': 'Ils nous font confiance',
  'home.clients': ['ZEN HILLS', 'OMNIDIOR IMMOBILIER', 'ZOYA · ZENATA', 'BLUE VALLEY'],
  'home.intro.eyebrow': 'Qui sommes-nous',
  'home.intro.titleLead': 'Une entreprise de terrain, ',
  'home.intro.titleAccent': 'rigoureuse',
  'home.intro.titleEnd': ' du premier coup de pelle à la réception.',
  'home.intro.lead':
    "Basée à Témara, Power Terass accompagne les promoteurs, les entreprises de construction et les maîtres d'ouvrage sur leurs travaux de terrassement, de VRD et de réseaux.",
  'home.intro.text':
    "Notre approche est simple : des moyens mécaniques adaptés, une équipe présente sur le chantier et un suivi topographique à chaque étape. Du décapage au réglage final, chaque cote compte.",
  'home.intro.points': [
    'Étude de terrain et implantation topographique',
    'Moyens mécaniques adaptés à chaque phase',
    'Suivi qualité et sécurité sur toute la durée',
    'Planning partagé en réunion hebdomadaire',
  ],
  'home.intro.cta': 'Découvrir notre approche',
  'home.intro.image': '/images/about.webp',
  'home.intro.imageAlt': 'Équipe Power Terass et pelle CAT 323D lors de la pose d’une conduite',
  'home.intro.statLabel': 'Chantier ZOYA · Zen Hills',
  'home.intro.statValue': '79 914 m³',
  'home.intro.statNote': 'terrassés en 6 phases',
  'home.intro.badge': 'Éco-Cité de Zenata',

  // ---------- Accueil : services ----------
  'home.services.eyebrow': 'Nos métiers',
  'home.services.title1': 'Du décapage à la réception, ',
  'home.services.title2': 'un seul interlocuteur.',
  'home.services.sideText':
    'Neuf familles de prestations pour préparer, équiper et viabiliser votre foncier, avec des équipes et des engins mobilisés selon les contraintes du site.',
  'home.services.link': 'Tous les services',

  // ---------- Accueil : méthode ----------
  'home.method.eyebrow': 'Notre méthode',
  'home.method.title1': 'Un chantier maîtrisé, ',
  'home.method.title2': 'phase par phase.',
  'home.method.lead':
    "Chaque opération suit le même fil : on mesure, on implante, on décape, on excave par passes et on réceptionne. Les points d'arrêt qualité bloquent la suite tant qu'ils ne sont pas validés.",
  'home.method.image': '/images/method.webp',
  'home.method.imageAlt':
    'Pelle hydraulique et trépied de topographie en bord de tranchée sur un chantier Power Terass',
  'home.method.floatTitle': 'Qualité contrôlée',
  'home.method.floatText': 'Relevé, implantation, réception',

  // ---------- Accueil : moyens ----------
  'home.fleet.eyebrow': 'Nos moyens',
  'home.fleet.title1': 'Des machines prêtes. ',
  'home.fleet.title2': 'Des conducteurs expérimentés.',
  'home.fleet.sideText':
    "Pelles hydrauliques, brise-roches, camions-bennes et moyens topographiques : notre parc est dimensionné pour absorber les cadences d'un chantier résidentiel ou d'un lot VRD.",
  'home.fleet.link': 'Voir le parc et les capacités',
  'home.fleet.image': '/images/fleet.webp',
  'home.fleet.imageAlt':
    'Deux pelles CAT 336D et camions-bennes sur un chantier de terrassement Power Terass',
  'home.fleet.cardLabel': 'Parc mobilisable',
  'home.fleet.cardValue': '6–8 pelles',
  'home.fleet.cardNote': 'dont 2 équipées BRH',
  'home.fleet.cta': 'Découvrir le parc',

  // ---------- Accueil : réalisations ----------
  'home.projects.eyebrow': 'Réalisations',
  'home.projects.title1': 'Des chantiers réels, ',
  'home.projects.title2': 'des repères concrets.',
  'home.projects.sideText':
    "Résidences, lotissements, réseaux et location d'engins : voici quelques opérations sur lesquelles nos équipes sont engagées.",
  'home.projects.link': 'Toutes les réalisations',

  // ---------- Accueil : galerie ----------
  'home.gallery.eyebrow': 'Chantiers en images',
  'home.gallery.title1': 'Notre terrain, ',
  'home.gallery.title2': 'notre réalité.',
  'home.gallery.text':
    'Pelles, tranchées, conduites et enrobés : des photos prises sur nos chantiers, au plus près du terrain.',
  'home.gallery.cta': 'Voir toute la galerie',

  // ---------- Accueil : engagements ----------
  'home.values.eyebrow': 'Nos engagements',
  'home.values.title1': 'Ce qui ne se négocie pas ',
  'home.values.title2': 'sur un chantier.',

  // ---------- Sections outil (accueil) ----------
  'comparison.eyebrow': 'Avant / après',
  'comparison.title1': 'Du terrain brut ',
  'comparison.title2': 'à la plateforme livrée.',
  'comparison.sideText':
    'Sur le chantier ZOYA, Zen Hills, le terrain a été décapé, terrassé en pleine masse et réglé à ± 5 cm. Les photos réelles sont dans la galerie.',
  'comparison.link': 'Voir le chantier ZOYA',
  'comparison.banner': {
    image: '/images/project-zoya.webp',
    alt: 'Plateforme terrassée du chantier ZOYA — Zen Hills',
    caption: 'ZOYA · Éco-Cité de Zenata',
  },
  'comparison.rows': [
    { label: 'Production en volumes', value: '79 914 m³ terrassés sur ZOYA' },
    { label: 'Fouille la plus profonde', value: '7,9 m en deux tranches' },
    { label: 'Réglage et contrôle', value: '± 5 cm, contrôle topographique par phase' },
    { label: 'Machine principale', value: '6–8 pelles 25–40 t, dont 2 équipées BRH' },
    { label: 'Transport des déblais', value: '14–16 camions-bennes 8x4' },
    { label: 'Réception', value: 'PV contradictoires par phase' },
  ],

  'estimate.eyebrow': 'Estimation express',
  'estimate.title1': 'Estimez le volume de terre ',
  'estimate.title2': 'en quelques secondes.',
  'estimate.sideText':
    'Choisissez le type de travaux et ajustez les dimensions. Vous obtenez le volume en place, le volume foisonné et le nombre de camions, pour préparer votre demande de devis.',
  'estimate.link': 'Demander un devis',
  'estimate.foisonnement': 1.25,
  'estimate.camion': 16,
  'estimate.rendement': 900,
  'estimate.cta': 'Envoyer cette estimation',
  'estimate.presets': [
    {
      id: 'plateforme',
      label: 'Plateforme / fouille',
      unit: 'm²',
      unitLabel: 'Surface de la plateforme',
      min: 100,
      max: 5000,
      defaultLength: 400,
      defaultWidth: 0,
      defaultDepth: 2.5,
      note: 'Fouille en pleine masse entre deux niveaux.',
    },
    {
      id: 'tranchee',
      label: 'Tranchée réseaux',
      unit: 'ml',
      unitLabel: 'Longueur de la tranchée',
      min: 20,
      max: 2000,
      defaultLength: 200,
      defaultWidth: 1.2,
      defaultDepth: 1.8,
      note: 'Tranchée blindée avec remblai sélectionné.',
    },
    {
      id: 'voirie',
      label: 'Voirie à réfectionner',
      unit: 'm²',
      unitLabel: 'Surface de chaussée',
      min: 100,
      max: 10000,
      defaultLength: 600,
      defaultWidth: 6,
      defaultDepth: 0.6,
      note: 'Démolition et réfection de chaussée existante.',
    },
  ],
  'estimate.hypotheses': [
    'Volume foisonné = volume en place × {foisonnement}',
    'Camion-benne 8x4 de {camion} m³',
    'Facilité d’accès, nature du sol et pente à confirmer sur site',
  ],

  'access.eyebrow': 'Accès au chantier',
  'access.title1': 'Votre accès laisse-t-il passer ',
  'access.title2': 'l’engin ?',
  'access.sideText':
    'Entrez la largeur de votre portail, la hauteur libre (câbles, portique) et la charge admise par le sol ou l’ouvrage. Nous affichons les engins compatibles. Les chiffres restent indicatifs : notre équipe confirme à la visite.',
  'access.widthLabel': 'Largeur de passage',
  'access.heightLabel': 'Hauteur libre',
  'access.weightLabel': 'Charge admise',
  'access.defaults': { width: 4, height: 4.5, weight: 40 },
  'access.machines': [
    {
      name: 'Pelle hydraulique 25–40 t',
      use: 'Terrassement, chargement, rippage',
      width: 3.4,
      height: 3.3,
      weight: 40,
    },
    {
      name: 'Pelle 30 t équipée BRH',
      use: 'Brise-roche hydraulique, bancs cimentés',
      width: 3.4,
      height: 3.5,
      weight: 38,
    },
    {
      name: 'Camion-benne 8x4',
      use: 'Évacuation des déblais',
      width: 2.55,
      height: 3.5,
      weight: 32,
    },
    {
      name: 'Chargeuse sur pneus',
      use: 'Reprise des stocks, entretien des pistes',
      width: 3.0,
      height: 3.4,
      weight: 20,
    },
  ],

  'formsuivi.eyebrow': 'Demander un devis',
  'formsuivi.title1': 'Ce qui vous attend ',
  'formsuivi.title2': 'après votre demande.',
  'formsuivi.lead':
    'Pas de jargon, pas de surprise : nous répondons vite, avec une proposition claire et un calendrier réaliste.',
  'formsuivi.cta': 'Demander un devis gratuit',
  'formsuivi.note': 'Réponse sous 24 h ouvrées · Devis gratuit et sans engagement',

  'faq.eyebrow': 'Questions fréquentes',
  'faq.title1': 'Les réponses ',
  'faq.title2': 'aux questions les plus posées.',
  'faq.text':
    'Une question technique n’est pas dans la liste ? Écrivez-nous ou appelez directement : nous répondons avant tout engagement.',

  // ---------- Pied de page ----------
  'footer.tags': ['Terrassement', 'VRD', 'Réseaux', 'Engins BTP'],
  'footer.servicesTitle': 'Services',
  'footer.companyTitle': 'Entreprise',
  'footer.contactTitle': 'Contact',
  'footer.rights': 'Tous droits réservés',

  // ---------- Héro et texte des pages ----------
  'services.hero.eyebrow': 'Nos services',
  'services.hero.title1': 'Des travaux pensés ',
  'services.hero.title2': 'pour durer.',
  'services.hero.subtitle':
    'Neuf familles de prestations pour préparer votre foncier, réaliser vos voiries et réseaux, sécuriser les fouilles profondes, protéger votre site des eaux de ruissellement et mettre à disposition les engins adaptés à votre chantier.',
  'services.hero.image': '/images/about.webp',
  'services.hero.lead':
    'Chaque prestation peut être réalisée seule ou intégrée à un lot plus large. Dans tous les cas, un interlocuteur unique suit le chantier, du premier relevé à la réception.',
  'services.hero.badges': [
    'Grand Casablanca',
    'Rabat · Témara',
    'Chantiers privés & promoteurs',
  ],
  'services.hero.cta': 'Parler de ce besoin',

  'engins.hero.eyebrow': 'Nos engins',
  'engins.hero.title1': 'Un parc prêt pour ',
  'engins.hero.title2': 'votre chantier.',
  'engins.hero.subtitle':
    'Des pelles hydrauliques aux camions-bennes, en passant par les brise-roches et la topographie : nous mobilisons les moyens nécessaires, avec des conducteurs expérimentés.',
  'engins.hero.image': '/images/fleet.webp',
  'engins.hero.cta': 'Demander ce moyen',

  'realisations.hero.eyebrow': 'Réalisations',
  'realisations.hero.title1': 'La preuve par ',
  'realisations.hero.title2': 'le terrain.',
  'realisations.hero.subtitle':
    "Des chantiers de terrassement, de VRD et de location d'engins, avec des volumes, des délais et des contraintes bien réels.",
  'realisations.hero.image': '/images/project-zoya.webp',

  'apropos.hero.eyebrow': 'À propos',
  'apropos.hero.title1': 'Le terrain comme métier. ',
  'apropos.hero.title2': 'La méthode comme signature.',
  'apropos.hero.subtitle':
    "Power Terass met l'humain, la machine et la précision au service de votre projet. Basés à Témara, nous travaillons sur le Grand Casablanca et partout au Maroc.",
  'apropos.hero.image': '/images/method.webp',

  'contact.hero.eyebrow': 'Contact',
  'contact.hero.title1': 'Parlons de ',
  'contact.hero.title2': 'votre chantier.',
  'contact.hero.subtitle':
    'Un devis, une question technique ou un besoin en engins ? Remplissez le formulaire ou contactez-nous directement par téléphone ou WhatsApp.',
  'contact.hero.image': '/images/project-blue-valley.webp',

  // ---------- Appel à l'action (bas de pages) ----------
  'cta.eyebrow': 'Votre chantier, notre terrain',
  'cta.title': 'Un terrain à préparer ? Parlons-en.',
  'cta.text':
    "Décrivez-nous votre projet, votre parcelle ou votre besoin en engins. Notre équipe vous répond avec une proposition claire, adaptée au terrain et au délai.",
  'cta.button': 'Demander un devis',
  'cta.whatsapp': 'Contacter Power Terass sur WhatsApp',
  'cta.whatsappLabel': 'WhatsApp',
  'cta.preMessage':
    'Bonjour Power Terass, je souhaite échanger au sujet d’un projet de terrassement / VRD.',
  'cta.servicesTitle': "Plusieurs lots à confier ? Nous coordonnons l'ensemble.",
  'cta.servicesText':
    'Terrassement, réseaux et voirie peuvent être regroupés dans un même marché. Dites-nous ce que vous avez prévu, nous vous proposons un découpage clair.',
  'cta.enginsTitle': 'Un engin à mobiliser ? Dites-nous lequel.',
  'cta.enginsText':
    'Précisez le type de machine, la durée et le lieu du chantier. Nous revenons vers vous rapidement avec la disponibilité et les conditions.',
  'cta.realisationsTitle': 'Votre projet sera-t-il le prochain ?',
  'cta.realisationsText':
    "Envoyez-nous le plan de masse, le CCTP ou simplement l'idée de votre projet. Nous vous aidons à cadrer le périmètre et les moyens.",
  'cta.aproposTitle': 'Envie de construire quelque chose de solide ?',
  'cta.aproposText':
    'Confiez-nous la préparation de votre terrain. Nous vous répondons avec une approche claire, des moyens précis et un planning réaliste.',

  // ---------- Contact ----------
  'contact.form.eyebrow': 'Demande de devis',
  'contact.form.title': 'Décrivez votre besoin.',
  'contact.form.text':
    'Plus votre message est précis (surface, type de terrain, délai, plan disponible), plus notre réponse sera rapide et juste.',
  'contact.form.success':
    'Merci, votre demande est bien envoyée. Notre équipe vous répond sous 24 h ouvrées.',
  'contact.form.successEmail':
    'Merci, votre demande est bien enregistrée. Votre messagerie va aussi s’ouvrir avec le message pré-rempli.',
  'contact.form.emailSubject': 'Demande de devis',
  'contact.aside.title': 'Nous joindre directement',
  'contact.mapQuery': 'Avenue Tarik Ibn Ziad, Témara, Maroc',
  'contact.waPreMessage': 'Bonjour Power Terass, je souhaite avoir des informations.',

  // ---------- Textes des pages (à propos, services, engins, réalisations) ----------
  'apropos.about.eyebrow': 'Notre entreprise',
  'apropos.about.title1': 'Née à Témara, ',
  'apropos.about.title2': 'tournée vers les grands chantiers.',
  'apropos.about.lead':
    "Power Terass réalise des travaux de terrassement, de VRD, de réseaux et d'assainissement pour les promoteurs immobiliers, les entreprises de construction et les maîtres d'ouvrage privés.",
  'apropos.about.p2':
    "Notre force, ce sont des équipes de terrain soudées et un parc mécanique adapté aux opérations résidentielles comme aux chantiers linéaires. Nous intervenons du décapage initial jusqu'à la remise de la plateforme au gros œuvre.",
  'apropos.about.p3':
    'Chaque chantier est organisé autour de trois priorités : la sécurité des intervenants, la justesse des cotes et le respect du planning contractuel.',
  'apropos.about.cta': 'Travailler avec nous',
  'apropos.about.image': '/images/about.webp',
  'apropos.about.imageAlt':
    'Chantier de terrassement Power Terass avec pelle hydraulique et camion-benne',
  'apropos.about.locationTitle': 'Témara, Maroc',
  'apropos.about.locationText': 'Grand Casablanca · Rabat · tout le Maroc',

  'apropos.director.eyebrow': 'La direction',
  'apropos.director.title1': 'Une direction ',
  'apropos.director.title2': 'proche du terrain.',
  'apropos.director.text':
    "{name}, {role}, dirige Power Terass et engage l'entreprise sur chaque marché : des moyens adaptés, un planning tenu et une exécution contrôlée du premier relevé à la réception.",

  'apropos.org.eyebrow': 'Organisation de chantier',
  'apropos.org.title1': 'Une équipe complète, ',
  'apropos.org.title2': 'un seul interlocuteur.',
  'apropos.org.sideText':
    "Direction de projet, conduite de travaux, encadrement, topographie, maintenance et équipes d'engins : chaque fonction a sa responsabilité sur le chantier.",

  'apropos.values.eyebrow': 'Nos valeurs',
  'apropos.values.title1': 'Quatre principes, ',
  'apropos.values.title2': 'sur chaque chantier.',
  'apropos.values.lead':
    "Ils guident nos choix techniques, notre organisation et la relation que nous construisons avec chaque maître d'ouvrage.",

  'apropos.timeline.eyebrow': 'Notre méthode',
  'apropos.timeline.title1': "De l'implantation à la réception, ",
  'apropos.timeline.title2': 'cinq étapes.',
  'apropos.timeline.sideText':
    'Un processus éprouvé sur les terrassements généraux, transposable aux voiries, aux réseaux et aux ouvrages.',

  'apropos.identity.eyebrow': 'Informations légales',
  'apropos.identity.title1': 'Une entreprise ',
  'apropos.identity.title2': 'identifiable et assurée.',
  'apropos.identity.text':
    "Retrouvez ci-contre nos identifiants administratifs. Les attestations d'assurance et documents contractuels sont transmis sur demande dans le cadre de chaque marché.",
  'apropos.identity.link': 'Demander nos documents',

  'services.intro.lead':
    'Chaque prestation peut être réalisée seule ou intégrée à un lot plus large. Dans tous les cas, un interlocuteur unique suit le chantier, du premier relevé à la réception.',
  'services.intro.badges': [
    'Grand Casablanca',
    'Rabat · Témara',
    'Chantiers privés & promoteurs',
  ],

  'engins.page.eyebrow': 'Le parc',
  'engins.page.title1': 'Les bons moyens, ',
  'engins.page.title2': 'au bon moment.',
  'engins.page.sideText':
    "Le nombre d'engins est ajusté à chaque phase et à la cadence requise. En cas d'intempéries ou d'aléa, le parc peut être renforcé pour tenir le planning.",
  'engins.highlights': [
    { value: '6–8', label: 'pelles hydrauliques mobilisables' },
    { value: '14–16', label: 'camions-bennes 8x4' },
    { value: '2', label: 'pelles équipées de BRH 3–4 t' },
  ],
  'engins.rental.eyebrow': 'Location avec chauffeur',
  'engins.rental.title1': 'Un engin, un conducteur, ',
  'engins.rental.title2': 'zéro mauvaise surprise.',
  'engins.rental.lead':
    "Vous n'avez pas à gérer la conduite, l'entretien courant ni la disponibilité des machines. Nous mettons à disposition des pelles équipées de godets et de brise-roches, opérées par nos conducteurs.",
  'engins.rental.brandsLabel': 'Marques que nous exploitons',
  'engins.rental.brands': ['CATERPILLAR', 'VOLVO', 'DOOSAN'],

  'realisations.page.eyebrow': 'Références chantiers',
  'realisations.page.title1': 'Ce que nous avons ',
  'realisations.page.title2': 'mis en œuvre.',
  'realisations.gallery.eyebrow': 'En images',
  'realisations.gallery.title1': 'Chantiers ',
  'realisations.gallery.title2': 'en images.',
  'realisations.gallery.text':
    'Pelles, tranchées, conduites et enrobés : des photos prises sur nos chantiers, au plus près du terrain.',
}

// Icônes utilisables pour les services et la mise en avant.
export const ICONS = [
  'Mountain',
  'Route',
  'Droplets',
  'Truck',
  'Hammer',
  'Layers',
  'Pickaxe',
  'Drill',
  'Waves',
  'Shovel',
  'HardHat',
  'Wrench',
  'Compass',
]

export const PROJECT_CATEGORIES = ['Terrassement', 'VRD & réseaux', "Location d'engins"]

const step = (number, title, text) => ({ number, title, text })

// Collections ordonnées (listes modifiables depuis l'administration).
export const DEFAULT_TABLES = {
  stats: [
    { value: '79 914 m³', label: 'terrassés sur ZOYA', sort: 0 },
    { value: '6–8', label: 'pelles hydrauliques', sort: 1 },
    { value: '14–16', label: 'camions-bennes 8x4', sort: 2 },
    { value: '6j/7', label: 'présence sur chantier', sort: 3 },
  ],

  services: [
    {
      slug: 'terrassement',
      number: '01',
      title: 'Terrassements généraux',
      icon: 'Mountain',
      summary:
        'Décapage, fouilles en pleine masse, terrassement rocheux et réglage de plateformes.',
      description:
        "Nous préparons votre terrain de A à Z : relevé contradictoire, décapage sélectif, extraction par passes successives et réglage du fond de fouille. Nos équipes travaillent aussi bien le terrain meuble que le grès, au rippage direct ou au brise-roche hydraulique.",
      bullets: [
        'Décapage et purge des terrains meubles',
        'Fouilles de sous-sols en tranches indépendantes',
        'Terrassement rocheux au rippage et au BRH',
        'Remblais, compactage et réglage à ± 5 cm',
      ],
      image: '/images/project-zoya.webp',
      sort: 0,
    },
    {
      slug: 'vrd',
      number: '02',
      title: 'VRD & voiries',
      icon: 'Route',
      summary:
        'Voiries, trottoirs, bordures, enrobés et aménagements extérieurs de vos projets.',
      description:
        "De la plateforme au revêtement final, nous réalisons les voiries et les aménagements qui donnent vie à un lotissement, une résidence ou une zone d'activité. Les couches de forme, bordures, trottoirs et enrobés sont exécutés selon les prescriptions du marché.",
      bullets: [
        'Terrassement de plateformes et corps de chaussée',
        'Bordures, caniveaux et trottoirs béton',
        'Enrobés à chaud BB 0/10 et GBB 0/20',
        'Réfection de voiries et trottoirs existants',
      ],
      image: '/images/project-blue-valley.webp',
      sort: 1,
    },
    {
      slug: 'reseaux',
      number: '03',
      title: 'Réseaux & assainissement',
      icon: 'Droplets',
      summary:
        'Tranchées blindées, conduites de refoulement PEHD, ouvrages d’assainissement et réseaux humides ou secs.',
      description:
        "Nous réalisons les tranchées et les ouvrages nécessaires à vos réseaux : eaux usées, eaux pluviales, eau potable et fourreaux. Le blindage, les lits de pose, les remblais sélectionnés et les essais sont suivis à chaque étape, jusqu'aux conduites de refoulement de grand diamètre (DN 900), ouvrages béton, pièces inox et robinetterie.",
      bullets: [
        'Fouilles en tranchée toutes profondeurs avec blindage',
        'Conduites PEHD PE100 jusqu’à DN 900, coudes, tés et essais',
        'Ouvrages béton : vidange, ventouse, sectionnement, inspection',
        'Remblais sable, gravette, GNA et géotextile',
      ],
      image: '/images/project-el-mansouria.webp',
      sort: 2,
    },
    {
      slug: 'location',
      number: '04',
      title: "Location d'engins avec chauffeur",
      icon: 'Truck',
      summary:
        'Pelles hydrauliques, BRH, camions et chargeuses, opérés par nos conducteurs.',
      description:
        "Besoin d'une pelle pour quelques jours ou d'un parc complet pour tout un chantier ? Nous mettons à votre disposition des engins entretenus et des conducteurs expérimentés, à la journée, à la semaine ou pour la durée de votre marché.",
      bullets: [
        'Pelles hydrauliques 25–40 t : CAT, Volvo, Doosan',
        'Brise-roches hydrauliques 3–4 t sur pelles 30 t',
        'Camions-bennes 8x4 et chargeuses sur pneus',
        'Mise à disposition à la journée ou au chantier',
      ],
      image: '/images/fleet.webp',
      sort: 3,
    },
    {
      slug: 'demolition',
      number: '05',
      title: 'Démolition & fouilles',
      icon: 'Hammer',
      summary:
        'Démolition de voiries et ouvrages, fouilles blindées, purges et évacuation.',
      description:
        "Nous démolissons les chaussées, trottoirs et ouvrages existants, puis nous évacuons les gravats vers une décharge autorisée. Pour les fouilles profondes ou en zone contrainte, nous adaptons le blindage et le mode opératoire.",
      bullets: [
        'Démolition de chaussées et trottoirs revêtus',
        'Fouilles toutes profondeurs avec blindage',
        'Purge de cavités et parties remaniées',
        'Évacuation des déblais vers décharge autorisée',
      ],
      image: '/images/about.webp',
      sort: 4,
    },
    {
      slug: 'ouvrages',
      number: '06',
      title: 'Ouvrages & aménagements',
      icon: 'Layers',
      summary:
        'Fossés, caniveaux, perrés maçonnés, béton de protection et raccordements.',
      description:
        "Autour de vos réseaux et de vos plateformes, nous réalisons les petits ouvrages qui protègent et prolongent l'ensemble : fossés en terre ou bétonnés, caniveaux, perrés, géotextile, gravette et raccordements sur l'existant.",
      bullets: [
        'Fossés en terre et béton de protection',
        'Caniveaux, perrés maçonnés et géotextile',
        'Raccordement sur réseaux existants',
        "Reconstruction d'ouvrages de rejet",
      ],
      image: '/images/project-blue-valley.webp',
      sort: 5,
    },
    {
      slug: 'terrassement-rocheux',
      number: '07',
      title: 'Terrassement rocheux & rippage',
      icon: 'Pickaxe',
      summary:
        'Extraction des grès et bancs cimentés au rippage direct ou au brise-roche hydraulique.',
      description:
        "Lorsque le terrain devient rocheux, nous adaptons la méthode : rippage direct dans les grès tendres, brise-roche hydraulique sur les bancs cimentés, extraction par passes et évacuation organisée. Chaque front est contrôlé et chaque cavité signalée avant de poursuivre.",
      bullets: [
        'Rippage direct des grès et horizons fracturés',
        'BRH 3–4 t sur pelles 30 t pour les bancs cimentés',
        'Extraction par passes et fronts de taille maîtrisés',
        'Repérage et purge des cavités karstiques',
      ],
      image: '/images/project-zoya.webp',
      sort: 6,
    },
    {
      slug: 'fouilles-profondes',
      number: '08',
      title: 'Fouilles profondes & purges',
      icon: 'Drill',
      summary:
        "Fouilles jusqu'à près de 8 m, talutage, rampes d'accès et purge des cavités avant réception du fond.",
      description:
        "Pour les sous-sols et les fouilles en pleine masse, nous organisons le terrassement en tranches indépendantes, avec rampes d'accès et pistes à sens unique. Le fond de fouille est réglé à ± 5 cm, purgé de ses parties remaniées et réceptionné par phase avec le géotechnicien et le maître d'œuvre.",
      bullets: [
        'Fouilles en pleine masse jusqu’à près de 8 m',
        "Rampes d'accès de 6 m de large, pente ≤ 10 %",
        'Talutage du terrain meuble en tête de fouille',
        'Purge des marmites et cavités, réception à ± 5 cm',
      ],
      image: '/images/about.webp',
      sort: 7,
    },
    {
      slug: 'fosses-protection',
      number: '09',
      title: 'Fossés de protection & eaux pluviales',
      icon: 'Waves',
      summary:
        "Interception des eaux de ruissellement : caniveaux, fossés, perrés, géotextile et raccordement à l'ouvrage de rejet.",
      description:
        "En amont d'une résidence ou d'un lotissement, nous réalisons les ouvrages qui interceptent les eaux de ruissellement et les conduisent gravitairement à l'ouvrage de rejet. Le périmètre comprend les terrassements, le caniveau en béton, le fossé en terre et son béton de protection, le perré maçonné, le géotextile, la gravette, le raccordement sur la conduite existante et la reconstruction de l'ouvrage de rejet.",
      bullets: [
        'Terrassements et purge des zones meubles',
        'Caniveau béton, fossé en terre et béton de protection',
        'Perré maçonné, géotextile et gravette',
        'Raccordement sur conduite existante et ouvrage de rejet',
      ],
      image: '/images/project-blue-valley.webp',
      sort: 8,
    },
  ],

  fleet: [
    {
      number: '01',
      name: 'Pelles hydrauliques 25–40 t',
      brands: 'CAT 325 · CAT 336/340 · Volvo EC380 · Doosan 420',
      description:
        'Décapage, extraction en rippage direct, chargement, rampes et réglage.',
      capacity: '6 à 8 pelles sur chantier',
      sort: 0,
    },
    {
      number: '02',
      name: 'Brise-roches hydrauliques 3–4 t',
      brands: 'Montés sur pelles 30 t',
      description:
        'Fragmentation des bancs cimentés et conglomératiques, en blocs ≤ 60 cm.',
      capacity: '2 pelles équipées BRH',
      sort: 1,
    },
    {
      number: '03',
      name: 'Camions-bennes 8x4',
      brands: 'Évacuation des déblais',
      description:
        'Rotation organisée depuis les zones de chargement vers les exutoires validés.',
      capacity: '14 à 16 camions',
      sort: 2,
    },
    {
      number: '04',
      name: 'Chargeuses sur pneus',
      brands: 'Chargeuse + mini-chargeuse',
      description:
        'Reprise des stocks provisoires, entretien des pistes et des rampes, nettoyage.',
      capacity: '2 machines',
      sort: 3,
    },
    {
      number: '05',
      name: 'Moyens topographiques',
      brands: 'Station totale · GPS',
      description:
        'Implantation des emprises, contrôle de chaque passe et nivellement final.',
      capacity: 'Équipe topo dédiée',
      sort: 4,
    },
    {
      number: '06',
      name: 'Camion-citerne',
      brands: 'Sur demande',
      description:
        'Arrosage des pistes, maîtrise des poussières et besoins en eau du chantier.',
      capacity: 'Mobilisable selon site',
      sort: 5,
    },
  ],

  projects: [
    {
      slug: 'zoya',
      title: 'ZOYA — Zen Hills',
      location: 'Éco-Cité de Zenata',
      category: 'Terrassement',
      client: 'ZEN HILLS · Groupe MFADEL',
      description:
        'Lot 0 – Terrassements généraux pour 16 immeubles (6 R+7 et 10 R+4) sur deux niveaux de sous-sol.',
      longDescription:
        "Sur une parcelle d'environ 13 416 m², Power Terass a été retenue pour le décapage, la fouille en pleine masse et le réglage des fonds de fouille de deux tranches indépendantes, jusqu'à près de 8 m de profondeur. Le chantier est organisé en six phases, avec deux rampes d'accès de 6 m à pente ≤ 10 %, une piste centrale à sens unique et un stock provisoire de remblais réutilisables. Les bancs rocheux sont traités au rippage ou au BRH et les cavités karstiques purgées avant réception.",
      image: '/images/project-zoya.webp',
      stats: [
        { value: '79 914 m³', label: 'volume terrassé' },
        { value: '7,9 m', label: 'profondeur de fouille' },
        { value: '6 phases', label: 'sur 3 mois' },
      ],
      scope: [
        'Décapage de la partie hachurée : 10 683 m³',
        'Terrassement en pleine masse : 69 231 m³',
        'Terrassement rocheux au rippage et au BRH',
        '2 tranches : fonds à 5,25 et 3,35 NGM',
        "Rampes d'accès de 6 m, pente ≤ 10 %",
        'Réglage à ± 5 cm et PV de réception par phase',
      ],
      year: '2026 – 2027',
      sort: 0,
    },
    {
      slug: 'blue-valley',
      title: 'Fossé de protection — Blue Valley',
      location: 'El Menzeh · Skhirat-Témara',
      category: 'VRD & réseaux',
      client: 'OMNIDIOR IMMOBILIER',
      description:
        "Fossé extérieur en amont de la résidence pour intercepter les eaux de ruissellement et les conduire à l'ouvrage de rejet.",
      longDescription:
        "En amont de la Résidence Blue Valley, à El Menzeh, Power Terass réalise les huit postes du fossé de protection extérieure. Le fossé intercepte les eaux de ruissellement et les conduit gravitairement à l'ouvrage de rejet. Les travaux sont menés au voisinage d'un mur de soutènement et de réseaux existants, dont une conduite DN 315 : un mode opératoire est soumis avant intervention et la semelle du mur est protégée.",
      image: '/images/project-blue-valley.webp',
      stats: [
        { value: '8 postes', label: 'au bordereau' },
        { value: '45 jours', label: 'délai contractuel' },
        { value: '12 mois', label: 'de garantie' },
      ],
      scope: [
        'Terrassements et purge des zones meubles',
        'Caniveau béton, fossé en terre et béton de protection',
        'Perré maçonné, géotextile et gravette',
        'Raccordement sur la conduite existante',
        'Reconstruction de l’ouvrage de rejet',
        'Protection du mur de soutènement et de la conduite DN 315',
      ],
      year: '2026',
      sort: 1,
    },
    {
      slug: 'el-mansouria',
      title: 'Réseaux & voiries — El Mansouria',
      location: 'El Mansouria · Lot 08',
      category: 'VRD & réseaux',
      client: 'Chantier privé',
      description:
        "Tranchées blindées, conduite de refoulement PEHD DN 900 sur 858 ml, ouvrages d'assainissement et réfection de voirie à l'identique.",
      longDescription:
        "Sur le lot 08, à El Mansouria, Power Terass conduit un lot complet de terrassements, de réseaux d'assainissement et de réfection de voirie. Les tranchées sont ouvertes toutes profondeurs avec blindage et les déblais évacués vers la décharge publique. Les remblais sont sélectionnés — sable de carrière 0/3, gravette 8/15, GNA 0/31,5, GNR 0/20 — avec géotextile Bidim S42. La conduite de refoulement en PEHD PE100 PN10 DN 900 est posée sur 858 ml, avec coudes, tés et essai d'étanchéité, puis équipée de six ouvrages béton (vidange DN 300, ventouse DN 200, sectionnement, inspection), de pièces spéciales inox 316L PN10 et de robinetterie. En surface, chaussée et trottoirs sont démolis puis reconstitués à l'identique : enrobés à chaud BB 0/10, couche de base GBB 0/20, bordures et traversée de la chabata existante.",
      image: '/images/project-el-mansouria.webp',
      stats: [
        { value: '858 ml', label: 'conduite PEHD DN 900' },
        { value: '6 ouvrages', label: 'béton d’assainissement' },
        { value: 'BB 0/10', label: 'enrobés à chaud' },
      ],
      scope: [
        'Terrassement en tranchée toutes profondeurs avec blindage',
        'Remblais sable 0/3, gravette 8/15, GNA 0/31,5 et GNR 0/20',
        'Géotextile Bidim S42 et purge des matériaux meubles',
        'Conduite PEHD PE100 PN10 DN 900 sur 858 ml, coudes, tés et essai d’étanchéité',
        '6 ouvrages béton : vidange DN 300, ventouse DN 200, sectionnement et inspection',
        'Pièces spéciales inox 316L PN10, vannes DN 900/300 et ventouse DN 200',
        'Démolition et réfection de voirie : BB 0/10, GBB 0/20, trottoirs et bordures',
        'Traversée de la chabata existante',
      ],
      year: '2026',
      sort: 2,
    },
    {
      slug: 'galerie-ain-chock',
      title: 'Location d’engins — Galerie Ain Chock',
      location: 'Ain Chock · Casablanca',
      category: "Location d'engins",
      client: 'Chantier privé',
      description:
        "Mise à disposition de pelles CAT 325 et Doosan 420 avec chauffeurs pour l'aménagement de la galerie.",
      longDescription:
        "Pour l'aménagement de la galerie, Power Terass met à disposition deux pelles hydrauliques équipées de godets et de brise-roches, avec leurs conducteurs. Un mode de location avec chauffeur qui transfère au prestataire la conduite, l'entretien courant et la disponibilité des machines.",
      image: '/images/about.webp',
      stats: [
        { value: '2 pelles', label: 'mobilisées' },
        { value: 'CAT 325', label: 'équipée godet + BRH' },
        { value: 'Doosan 420', label: 'équipée godet + BRH' },
      ],
      scope: [
        'Pelles hydrauliques équipées godet et BRH',
        'Conducteurs d’engins expérimentés',
        'Location avec chauffeur pour la durée du chantier',
        'Maintenance et suivi des heures machine',
      ],
      year: '2026',
      sort: 3,
    },
  ],

  slides: [
    {
      image: '/images/chantier/chantier-02.webp',
      alt: 'Deux pelles hydrauliques posent une conduite en acier au coucher du soleil',
      title: 'Pose de conduite',
      caption: 'Réseaux · coucher de soleil sur le chantier',
      sort: 0,
    },
    {
      image: '/images/chantier/chantier-12.webp',
      alt: 'Pelles hydrauliques et camion sur un terrassement en zone urbaine',
      title: 'Terrassement urbain',
      caption: 'Terrassement · immeubles et pelles en action',
      sort: 1,
    },
    {
      image: '/images/chantier/chantier-11.webp',
      alt: 'Deux pelles CAT 336D et camions-bennes sur un chantier de terrassement',
      title: 'Pelles CAT 336D',
      caption: 'Engins · parc mobilisable sur chantier',
      sort: 2,
    },
    {
      image: '/images/chantier/chantier-14.webp',
      alt: 'Finisseur d’enrobé et équipe au sol sur une rue en chantier',
      title: 'Enrobés à chaud',
      caption: 'VRD · mise en œuvre de la voirie',
      sort: 3,
    },
    {
      image: '/images/chantier/chantier-09.webp',
      alt: 'Équipe en tenue orange et pelle CAT 323D guidant une conduite en acier',
      title: 'Équipe sur chantier',
      caption: 'Réseaux · pose de conduite à la pelle',
      sort: 4,
    },
  ],

  gallery: [
    {
      image: '/images/chantier/chantier-02.webp',
      alt: 'Deux pelles hydrauliques posent une conduite en acier au coucher du soleil',
      title: 'Pose de conduite au coucher du soleil',
      caption: 'Réseaux',
      category: 'Réseaux',
      layout: 'wide',
      sort: 0,
    },
    {
      image: '/images/chantier/chantier-07.webp',
      alt: 'Pelles CAT 336D avec brise-roche hydraulique dans un tas de blocs de pierre',
      title: 'Brise-roche dans les blocs',
      caption: 'Terrassement',
      category: 'Terrassement',
      layout: 'tall',
      sort: 1,
    },
    {
      image: '/images/chantier/chantier-08.webp',
      alt: 'Pelle Doosan DX300LC guidant une conduite en acier au-dessus de tas de gravier',
      title: 'Pelle Doosan et conduite PEHD',
      caption: 'Réseaux',
      category: 'Réseaux',
      layout: 'wide',
      sort: 2,
    },
    {
      image: '/images/chantier/chantier-19.webp',
      alt: 'Longue tranchée avec conduite posée le long d’une clôture de chantier',
      title: 'Tranchée réseaux le long de la clôture',
      caption: 'Réseaux',
      category: 'Réseaux',
      layout: 'tall',
      sort: 3,
    },
    {
      image: '/images/chantier/chantier-14.webp',
      alt: 'Finisseur d’enrobé et équipe au sol sur une rue en chantier',
      title: 'Mise en œuvre d’enrobé',
      caption: 'Voirie',
      category: 'Voirie',
      layout: 'wide',
      sort: 4,
    },
    {
      image: '/images/chantier/chantier-05.webp',
      alt: 'Camion-benne bleu déversant de la grave sur une plateforme',
      title: 'Apport de grave à la benne',
      caption: 'Voirie',
      category: 'Voirie',
      layout: 'tall',
      sort: 5,
    },
    {
      image: '/images/chantier/chantier-09.webp',
      alt: 'Équipe en tenue orange et pelle CAT 323D guidant une conduite en acier',
      title: 'Équipe et pelle CAT 323D',
      caption: 'Terrassement',
      category: 'Terrassement',
      layout: 'wide',
      sort: 6,
    },
    {
      image: '/images/chantier/chantier-22.webp',
      alt: 'Godet d’une pelle hydraulique au fond d’une tranchée en terrain sec',
      title: 'Tranchée à la pelle',
      caption: 'Terrassement',
      category: 'Terrassement',
      layout: 'tall',
      sort: 7,
    },
    {
      image: '/images/chantier/chantier-12.webp',
      alt: 'Pelles hydrauliques et camion sur un terrassement en zone urbaine',
      title: 'Terrassement en zone urbaine',
      caption: 'Terrassement',
      category: 'Terrassement',
      layout: 'wide',
      sort: 8,
    },
    {
      image: '/images/chantier/chantier-13.webp',
      alt: 'Pelle CAT dans une tranchée profonde en terre rouge',
      title: 'Tranchée en terre rouge',
      caption: 'Réseaux',
      category: 'Réseaux',
      layout: 'tall',
      sort: 9,
    },
    {
      image: '/images/chantier/chantier-15.webp',
      alt: 'Rue de résidence avec tranchée rebouchée en grave entre deux rangées de villas',
      title: 'Rue de résidence après remblai',
      caption: 'Voirie',
      category: 'Voirie',
      layout: 'wide',
      sort: 10,
    },
    {
      image: '/images/chantier/chantier-01.webp',
      alt: 'Pelle CAT et trépied de topographie en bord de tranchée',
      title: 'Contrôle topographique de la tranchée',
      caption: 'Terrassement',
      category: 'Terrassement',
      layout: 'tall',
      sort: 11,
    },
  ],

  values: [
    {
      title: 'Précision',
      text: 'Implantation, contrôle topographique de chaque passe et réglage à ± 5 cm avant réception.',
      sort: 0,
    },
    {
      title: 'Sécurité',
      text: 'Accès séparés, pistes à sens unique, rampes ≤ 10 %, protection des fouilles et des ouvrages existants.',
      sort: 1,
    },
    {
      title: 'Réactivité',
      text: "Un parc d'engins mobilisable rapidement et des équipes dédiées à chaque tranche.",
      sort: 2,
    },
    {
      title: 'Transparence',
      text: 'Relevés contradictoires, attachements signés et PV de réception par phase.',
      sort: 3,
    },
  ],

  steps: [
    step(
      '01',
      'Relevé & implantation',
      "Levé contradictoire du terrain naturel, implantation des emprises, des crêtes de talus et des repères altimétriques hors zone de travaux.",
    ),
    step(
      '02',
      'Décapage sélectif',
      "Terre végétale, remblais et déchets sont purgés. Les matériaux réutilisables sont stockés à l'emplacement validé par le maître d'œuvre.",
    ),
    step(
      '03',
      'Terrassement par passes',
      'Chaque phase est excavée en passes successives : les fronts restent stables et les cotes sont contrôlées en continu.',
    ),
    step(
      '04',
      'Roche & cas particuliers',
      'Rippage direct dans le grès tendre, BRH sur les bancs cimentés. Toute cavité est signalée, balisée, levée et purgée.',
    ),
    step(
      '05',
      'Réglage & réception',
      'Fond de fouille réglé à ± 5 cm, visite du géotechnicien, PV contradictoire par phase et remise de la plateforme au gros œuvre.',
    ),
  ],

  reasons: [
    {
      num: '01',
      title: 'Devis détaillé',
      text: 'Une proposition ligne par ligne : volumes, moyens, délais. Pas de forfait à l’aveugle.',
      sort: 0,
    },
    {
      num: '02',
      title: 'Un interlocuteur unique',
      text: 'Un conducteur de travaux dédié suit votre chantier du relevé à la réception.',
      sort: 1,
    },
    {
      num: '03',
      title: 'Planning partagé',
      text: 'Réunion hebdomadaire, avancement et points bloquants transmis à la MOE et au MOD.',
      sort: 2,
    },
    {
      num: '04',
      title: 'PV par phase',
      text: 'Chaque phase est réceptionnée par écrit. Le chantier ne continue qu’après validation.',
      sort: 3,
    },
  ],

  faq: [
    {
      question: 'Sur quelles zones intervenez-vous ?',
      answer:
        'Nous sommes basés à Témara et intervenons sur Témara, Rabat, Casablanca, Zenata et Skhirat-Témara. Pour les grands marchés, nous allons partout au Maroc.',
      sort: 0,
    },
    {
      question: 'Que comprend une demande de devis ?',
      answer:
        'La localisation du chantier, la surface ou le volume approximatif, la profondeur, la nature du sol, la largeur de l’accès et le délai souhaité. Un plan de masse ou quelques photos nous aident à répondre plus vite.',
      sort: 1,
    },
    {
      question: 'Comment est calculé le prix ?',
      answer:
        'Le prix dépend du volume, de la nature du sol (terrain meuble, grès, roche), de l’accès, de l’évacuation des déblais et du délai. Nous remettons une proposition détaillée, ligne par ligne.',
      sort: 2,
    },
    {
      question: 'Prenez-vous en charge l’évacuation des terres ?',
      answer:
        'Oui. Nos camions-bennes 8x4 évacuent les déblais vers une décharge autorisée. Les matériaux réutilisables peuvent aussi être stockés sur place à l’emplacement validé par le maître d’œuvre.',
      sort: 3,
    },
    {
      question: 'Comment gérez-vous la roche et les cavités ?',
      answer:
        'Le grès tendre est rippé directement. Les bancs cimentés sont traités au brise-roche hydraulique. Toute cavité est signalée, balisée, levée et purgée avant la réception du fond de fouille.',
      sort: 4,
    },
    {
      question: 'Peut-on louer un engin avec chauffeur ?',
      answer:
        'Oui, à la journée, à la semaine ou pour la durée du chantier. Pelles hydrauliques, pelles équipées BRH, camions-bennes et chargeuses sont mis à disposition avec leurs conducteurs et leur entretien.',
      sort: 5,
    },
  ],

  roles: [
    { role: 'Direction de projet', detail: 'Taoufik Ferhane, Directeur Général', sort: 0 },
    {
      role: 'Conducteur de travaux principal',
      detail: 'Pilotage, planning et situations',
      sort: 1,
    },
    {
      role: 'Chef de chantier terrassement',
      detail: 'Encadrement des équipes et des phases',
      sort: 2,
    },
    { role: 'Topographe', detail: 'Implantation, contrôles et métrés', sort: 3 },
    { role: 'Mécanicien', detail: 'Maintenance des engins et des BRH', sort: 4 },
    {
      role: "Chefs d'équipe & atelier",
      detail: "Conducteurs d'engins, ouvriers et signaleurs",
      sort: 5,
    },
  ],

  rituals: [
    {
      value: '6j/7',
      label: 'Sur chantier',
      text: 'Travail de 7h à 18h, samedi maintenu. Dimanches et jours fériés mobilisables pour le rattrapage, après accord du MOD.',
      sort: 0,
    },
    {
      value: 'Hebdo',
      label: 'Réunion de chantier',
      text: 'Avancement, prévisions de la semaine suivante et points bloquants, avec la MOE et le MOD.',
      sort: 1,
    },
    {
      value: 'Quotidien',
      label: 'Point de coordination',
      text: 'Un point chaque jour entre les équipes de terrassement, la topographie et l’atelier.',
      sort: 2,
    },
  ],

  commitments: [
    { text: 'Relevé contradictoire avant tout terrassement', sort: 0 },
    {
      text: 'Points d’arrêt qualité validés avant la phase suivante',
      sort: 1,
    },
    {
      text: 'Réunion de chantier hebdomadaire avec la MOE et le MOD',
      sort: 2,
    },
    {
      text: 'Mode opératoire validé avant toute intervention au voisinage d’ouvrages existants',
      sort: 3,
    },
    {
      text: 'Essais d’étanchéité et contrôle des soudures avant réception des réseaux',
      sort: 4,
    },
    { text: 'Interlocuteur unique pour le suivi du marché', sort: 5 },
  ],

  rentalSteps: [
    step(
      '01',
      'Décrivez le besoin',
      'Type de machine, durée, nature du terrain, accès et contraintes du site. Nous vous conseillons sur le dimensionnement.',
    ),
    step(
      '02',
      'Nous mobilisons',
      "L'engin et son conducteur sont positionnés au créneau convenu, avec les équipements adaptés à la mission.",
    ),
    step(
      '03',
      'Suivi & facturation',
      'Les heures et les interventions sont suivies. Vous recevez une facturation claire, à la journée, à la semaine ou au marché.',
    ),
  ],
}
