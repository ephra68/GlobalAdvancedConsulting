export type PublishStatus = "draft" | "published";

export type Service = {
  id?: string;
  status?: PublishStatus;
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: string;
  image: string;
  bullets: string[];
};

export type ImageCredit = {
  title: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
};

export type Sector = {
  id?: string;
  status?: PublishStatus;
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageCredit?: ImageCredit;
};

export type Project = {
  id?: string;
  status?: PublishStatus;
  slug: string;
  title: string;
  category: string;
  image: string;
  description?: string;
};

export type Training = {
  id?: string;
  status?: PublishStatus;
  slug: string;
  title: string;
  description: string;
};

export type NewsItem = {
  id?: string;
  status?: PublishStatus;
  slug: string;
  title: string;
  date: string;
  image: string;
  excerpt?: string;
  content?: string;
};

export type Testimonial = {
  id: string;
  status: PublishStatus;
  name: string;
  role: string;
  organization: string;
  quote: string;
  consent: boolean;
};

export const services: Service[] = [
  {
    slug: "assistance-technique",
    title: "Assistance technique",
    short: "Support opérationnel, conseil et accompagnement sur mesure.",
    description:
      "Nous accompagnons les structures dans l’optimisation de leurs systèmes, la gestion de projets d’amélioration et la mise en œuvre de solutions techniques efficaces.",
    icon: "🛠️",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    bullets: ["Audit technique", "Support de mise en œuvre", "Pilotage de projets"],
  },
  {
    slug: "conseil-strategique",
    title: "Conseil stratégique",
    short: "Vision claire, plan d’action structuré et pilotage durable.",
    description:
      "GLOBAL AC aide les organisations à clarifier leur stratégie, à piloter les transformations et à aligner les priorités opérationnelles sur leurs objectifs de développement.",
    icon: "📊",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    bullets: ["Stratégie", "Transformation", "Pilotage de performance"],
  },
  {
    slug: "etudes-diagnostics",
    title: "Études & diagnostics",
    short: "Analyse concrète des enjeux, besoins et leviers d’amélioration.",
    description:
      "Nous réalisons des diagnostics sectoriels, organisationnels et techniques afin d’identifier les points de blocage et les opportunités d’efficacité.",
    icon: "🔎",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    bullets: ["Études de faisabilité", "Diagnostics", "Recommandations"],
  },
  {
    slug: "formation",
    title: "Formation",
    short: "Compétences concrètes, formats adaptés et accompagnement durable.",
    description:
      "Nous concevons des formations sur mesure pour renforcer les compétences techniques, managériales et stratégiques des équipes et responsables.",
    icon: "🎓",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    bullets: ["Formations courts formats", "Ateliers", "Coaching"],
  },
  {
    slug: "sensibilisation",
    title: "Sensibilisation",
    short: "Diffusion de bonnes pratiques et levier de changement.",
    description:
      "Nos programmes de sensibilisation permettent de faire évoluer les comportements, renforcer la culture d’entreprise et diffuser les bonnes pratiques.",
    icon: "📢",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
    bullets: ["Ateliers", "Campagnes", "Animation de groupe"],
  },
  {
    slug: "seminaires",
    title: "Séminaires",
    short: "Échanges structurant autour des grands enjeux de développement.",
    description:
      "Nous organisons des séminaires et événements de cadrage pour favoriser les échanges, la compréhension collective et la dynamique d’innovation.",
    icon: "🎤",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    bullets: ["Animation d’événement", "Expertise thématique", "Networking"],
  },
  {
    slug: "management-de-projets",
    title: "Management de projets",
    short: "Pilotage de projets, qualité, suivi et amélioration continue.",
    description:
      "Nous assurons le pilotage de projets complexes en mettant en œuvre des méthodes rigoureuses, une gouvernance claire et un suivi de résultats.",
    icon: "🏗️",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    bullets: ["Suivi de projet", "Gouvernance", "Reporting"],
  },
  {
    slug: "appui-technique",
    title: "Appui technique et accompagnement spécialisé",
    short: "Support expert et accompagnement sur le terrain.",
    description:
      "Nous apportons une présence technique de proximité pour accompagner les équipes, sécuriser les livrables et améliorer la qualité d’exécution.",
    icon: "🤝",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
    bullets: ["Accompagnement", "Appui opérationnel", "Animation de changement"],
  },
];

export const sectors: Sector[] = [
  {
    slug: "agroalimentaire",
    title: "Agroalimentaire",
    description:
      "Soutien aux acteurs de la chaîne agroalimentaire pour améliorer la qualité, la sécurité, la valorisation et l’industrialisation des produits agricoles et alimentaires.",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Récolte de légumes frais pour la filière agroalimentaire",
  },
  {
    slug: "energie",
    title: "Énergie",
    description:
      "Développement de solutions énergétiques fiables et durables favorisant la performance, l’efficacité énergétique et l’accès à l’énergie.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Installation de panneaux solaires en plein air",
  },
  {
    slug: "environnement",
    title: "Environnement",
    description:
      "Promotion de solutions durables visant la protection de l’environnement, la gestion responsable des ressources naturelles et des déchets, ainsi que le respect des normes environnementales.",
    image:
      "https://images.unsplash.com/photo-1535338454770-8be927b5a00b?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Rhinocéros dans son habitat naturel africain",
  },
  {
    slug: "industrie",
    title: "Industrie",
    description:
      "Accompagnement des entreprises dans leur processus d’industrialisation, l’amélioration de leurs performances, le développement de leurs infrastructures et l’optimisation de leurs processus.",
    image:
      "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Ligne de production dans une usine moderne",
  },
  {
    slug: "informatique-communication",
    title: "Informatique et communication",
    description:
      "Accompagnement à la transformation numérique à travers des solutions technologiques innovantes, des systèmes d’information performants et des outils de communication modernes.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/African_Computer_Society_%28Student_Chapter%29.jpg/1280px-African_Computer_Society_%28Student_Chapter%29.jpg",
    imageAlt: "Étudiants africains bénéficiaires d’un programme de formation aux TIC en milieu rural",
    imageCredit: {
      title: "African Computer Society (Student Chapter)",
      author: "Daniel OBUOBI",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:African_Computer_Society_(Student_Chapter).jpg",
    },
  },
  {
    slug: "management-projets",
    title: "Management des projets",
    description:
      "Assistance dans la conception, la planification, la coordination et le suivi des projets afin d’assurer leur réussite et leur durabilité.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/The_Council.jpg/1280px-The_Council.jpg",
    imageAlt: "Réunion de village où les habitants planifient des activités et des projets communautaires",
    imageCredit: {
      title: "The Council",
      author: "MUCUNGUZI Jr ANOLD",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:The_Council.jpg",
    },
  },
  {
    slug: "sante",
    title: "Santé",
    description:
      "Appui aux établissements et acteurs du secteur de la santé pour renforcer la qualité des services, la gestion des ressources et les performances organisationnelles.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Waiting_for_Safari_Doctors_to_Arrive_%28Credit_Tojo_Andrianarivo%29.jpg/1280px-Waiting_for_Safari_Doctors_to_Arrive_%28Credit_Tojo_Andrianarivo%29.jpg",
    imageAlt: "Habitants attendant l’arrivée d’une équipe médicale mobile de Safari Doctors",
    imageCredit: {
      title: "Waiting for Safari Doctors to Arrive",
      author: "Safari Doctors (photo : Tojo Andrianarivo)",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Waiting_for_Safari_Doctors_to_Arrive_(Credit_Tojo_Andrianarivo).jpg",
    },
  },
  {
    slug: "transport",
    title: "Transport",
    description:
      "Accompagnement des organisations privées et publiques dans l’amélioration des systèmes de transport, de logistique et de mobilité pour une meilleure efficacité opérationnelle.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Public_Transport_bus.jpg/1280px-Public_Transport_bus.jpg",
    imageAlt: "Bus de transport public circulant à Kigali, au Rwanda",
    imageCredit: {
      title: "Public Transport bus",
      author: "Mrbobax",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Public_Transport_bus.jpg",
    },
  },
];

export const projects: Project[] = [
  {
    slug: "digitalisation-services-publics",
    title: "Digitalisation des services publics",
    category: "Public",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "etude-impact-environnemental",
    title: "Étude d’impact environnemental",
    category: "Environnement",
    image:
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "infrastructure-numerique",
    title: "Infrastructure numérique",
    category: "Technologie",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
  },
];

export const trainings: Training[] = [
  {
    slug: "informatique-digital",
    title: "Informatique & Digital",
    description: "Connaissances fondamentales et outils numériques pour les équipes modernes.",
  },
  {
    slug: "gestion-de-projet",
    title: "Gestion de Projet",
    description: "Méthodologies, planification et pilotage de projets facilitant la performance.",
  },
  {
    slug: "cybersecurite",
    title: "Cybersécurité",
    description: "Protection des données, sensibilisation et gestion des risques numériques.",
  },
  {
    slug: "analyse-donnees",
    title: "Analyse des Données",
    description: "Interprétation des données, tableaux de bord et prise de décision.",
  },
];

export const news: NewsItem[] = [
  {
    slug: "seminaire-innovation-agricole",
    title: "Séminaire d’innovation agricole au Tchad",
    date: "25 Sep",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "partenariat-strategique-numerique",
    title: "Partenariat stratégique pour un numérique inclusif",
    date: "18 Sep",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
  },
  {
    slug: "ia-au-service-du-developpement",
    title: "L’IA au service du développement",
    date: "10 Sep",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
  },
];
