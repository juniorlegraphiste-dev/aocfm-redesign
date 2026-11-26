import { IMG, type ImageDef } from "./images";

export type ProjectCategory = "foi" | "sante" | "education";

export interface Project {
  slug: string;
  category: ProjectCategory;
  title: string;
  place: string;
  /** Libellé de statut, uniquement à partir d'informations publiées par l'association. */
  status: string;
  summary: string;
  body: string[];
  needs?: string[];
  image: ImageDef;
  gallery: ImageDef[];
}

export const CATEGORY_LABEL: Record<ProjectCategory, string> = {
  foi: "Foi",
  sante: "Santé",
  education: "Éducation",
};

export const PROJECTS: Project[] = [
  {
    slug: "eglise-du-sacre-coeur-tavenina",
    category: "foi",
    title: "Église du Sacré-Cœur de Tavenina",
    place: "Tavenina, paroisse Sainte-Croix",
    status: "Dédicacée en octobre 2025",
    summary:
      "Un projet soutenu par la paroisse Saint-Pons : la dédicace a réuni plus de mille personnes autour de Mgr Donatien Francis Randriamalala.",
    body: [
      "La nouvelle église de Tavenina, dédiée au Sacré-Cœur de Jésus, avait été soutenue par la paroisse Saint-Pons (diocèse de Nice). Sa dédicace, en octobre 2025, a rassemblé plus de 1 000 personnes venues à pied, en moto ou en charrette, pour certaines dès la veille.",
      "L'AOCFM poursuit cet accompagnement : le conteneur parti en juillet 2026 transportait notamment des cloches destinées à l'église du Sacré-Cœur, accueillies à Tavenina par tout le village le 11 septembre.",
    ],
    needs: [
      "Un tabernacle pour l'église de Tavenina",
      "Installation électrique et sonorisation de l'église",
      "Missels",
      "Livres pour le catéchisme",
    ],
    image: IMG.churchMountains,
    gallery: [IMG.yellowChurch, IMG.sacredHeart, IMG.choir],
  },
  {
    slug: "notre-dame-de-la-divine-providence",
    category: "foi",
    title: "Notre-Dame de la Divine Providence",
    place: "Tavenina",
    status: "Patrimoine à préserver",
    summary:
      "La toute première église du village : le point de départ de la foi dans la communauté de Tavenina.",
    body: [
      "Cette église est bien plus qu'un lieu de culte : elle est le point de départ de la foi dans la communauté. Le Père Marc a raconté aux visiteurs l'histoire de famille à l'origine de cette première construction.",
      "Un héritage spirituel fort, qui rappelle l'importance de préserver et de soutenir ces lieux historiques, objectif de l'engagement « Foi » de l'AOCFM.",
    ],
    image: IMG.bellTower,
    gallery: [IMG.chapelInterior, IMG.massGroup, IMG.sister, IMG.massPriest],
  },
  {
    slug: "hopital-saint-fidele-antsakabary",
    category: "sante",
    title: "Hôpital Saint-Fidèle d'Antsakabary",
    place: "Antsakabary, district de Befandriana Nord (région de la Sofia)",
    status: "Financement acquis pour l'incinérateur",
    summary:
      "Consultations, hospitalisation et maternité, avec une infirmière, une sage-femme et une aide-soignante. Le premier médecin est à 130 km.",
    body: [
      "L'hôpital a été créé en 1965 par le Père Manfred Marie Marent, capucin, et Sœur Claire François, missionnaire et médecin française. Depuis 2007, les sœurs de la Divine Providence en sont responsables. Il n'y a plus de médecin sur place depuis décembre 2012.",
      "Les frais de fonctionnement (médicaments, salaires, entretien) sont financés par la participation des patients. Les bâtiments sont vétustes et nécessitent d'être réhabilités.",
      "Fin décembre 2025, l'AOCFM annonçait disposer du financement nécessaire à la construction d'un incinérateur pour les déchets de soins.",
    ],
    needs: [
      "Création d'un puits",
      "Création de latrines",
      "Construction d'un incinérateur pour les déchets de soins",
      "Un monitoring cardiaque",
      "Du matériel obstétrical, deux pèse-bébés",
      "Du matériel pour l'aménagement des salles de soins",
    ],
    image: IMG.hospital1,
    gallery: [IMG.hospSign, IMG.maternity, IMG.ward, IMG.consult, IMG.doctorDoor],
  },
  {
    slug: "conteneur-materiel-medical-scolaire",
    category: "sante",
    title: "Le premier conteneur : 2 200 kg vers Antsakabary",
    place: "De la France à Antsakabary-Tavenina",
    status: "Livré en septembre 2026",
    summary:
      "Matériel médical et scolaire, vêtements et cloches pour l'église : un voyage de plusieurs semaines, jusqu'au village.",
    body: [
      "Parti le 3 juillet 2026, le conteneur est arrivé à Antsiranana (Diego Suarez) le 30 août. Jean-Baptiste et Sœur Calistine ont mis trois jours de route pour le réceptionner. Le matériel destiné à la léproserie a été mis de côté et acheminé séparément : il est bien arrivé à Antsohihy.",
      "Le 11 septembre, le camion est arrivé à Tavenina sous les chants des villageois. Tout le matériel a été déposé chez les sœurs de la Divine Providence, en attendant d'être réparti entre les écoles et l'hôpital Saint-Fidèle.",
    ],
    image: IMG.truckBanner,
    gallery: [IMG.truckLoad, IMG.pallet, IMG.wheelchairs, IMG.walkers, IMG.crutches],
  },
  {
    slug: "soins-pour-fideline",
    category: "sante",
    title: "Des soins pour Fidéline",
    place: "Hôpital Saint-Fidèle, Antsakabary",
    status: "Soins en cours",
    summary:
      "Une jeune femme de 27 ans, frappée par la foudre : un don a permis l'achat du matériel nécessaire à ses pansements.",
    body: [
      "Fidéline, ménagère de 27 ans, a survécu à la foudre mais a été brûlée sur une grande partie du dos et du bras. Elle habite à 18 km d'Antsakabary et doit rester à l'hôpital pour des pansements quotidiens.",
      "À la suite de l'appel de l'AOCFM, un don a permis à Sœur Goretti d'acheter le matériel nécessaire. Le carton de pansements a été transporté de Befandriana à l'hôpital par moto-taxi. Son état s'améliore de jour en jour grâce au travail des soignantes.",
    ],
    image: IMG.boxesMed,
    gallery: [IMG.bed, IMG.hospVisit],
  },
  {
    slug: "ecole-publique-de-tavenina",
    category: "education",
    title: "École publique de Tavenina",
    place: "Tavenina",
    status: "Priorité : reconstruction d'une classe",
    summary:
      "Reconstruire la salle détruite par un ouragan et restaurer les toitures percées de toutes parts.",
    body: [
      "En 2023, la restauration a été engagée par le Père Marc Tongalahy grâce à la vente de vanille et à l'aide des paroissiens de Saint-Pons. L'AOCFM prend le relais : reconstruire la salle de classe entièrement détruite et restaurer les toits.",
      "Lors de la visite d'octobre 2025, l'ampleur des travaux restants était manifeste : classes surchargées, portes cassées, toits percés, bancs usés.",
    ],
    needs: [
      "Restauration de l'école (toitures, réfection complète d'une classe, embellissement)",
      "Matériel d'aménagement : armoires, bancs, bureaux",
      "Manuels scolaires et fournitures",
    ],
    image: IMG.schoolFlag,
    gallery: [IMG.pupilsDesk, IMG.classroom1, IMG.classroomEmpty, IMG.schoolMount, IMG.pupilsPortrait],
  },
  {
    slug: "ecole-catholique-de-tavenina",
    category: "education",
    title: "École catholique de Tavenina : un mur de soutènement",
    place: "Tavenina",
    status: "Priorité — travaux prévus après la saison des pluies",
    summary:
      "Construite en 1997, l'école est menacée par l'érosion du flanc de colline et par les inondations.",
    body: [
      "Petit à petit, les intempéries érodent la colline : des failles se creusent, la distance entre les bâtiments et le bord abrupt diminue, et la terre s'est creusée sous la fosse septique. Les inondations ont atteint 2 mètres de haut, nécessitant l'évacuation des habitants du bas de Tavenina.",
      "Il est urgent de construire un mur de soutènement le long de la piste. L'AOCFM souhaite commencer les travaux après la saison des pluies, à partir du mois de mai. L'aménagement de latrines pour l'école fait aussi partie des besoins identifiés.",
    ],
    needs: ["Mur de soutènement le long de la piste", "Aménagement de latrines"],
    image: IMG.pupilsColor,
    gallery: [IMG.childrenSitting, IMG.schoolFlag2],
  },
  {
    slug: "materiel-scolaire-et-peluches",
    category: "education",
    title: "Matériel scolaire, jeux et peluches",
    place: "Tavenina",
    status: "Collectes et distributions",
    summary:
      "Des valises remplies de peluches, de cahiers et de vêtements, et des visages qui s'illuminent.",
    body: [
      "Avant le départ d'octobre 2025, les valises ont été remplies de peluches, de matériel scolaire et de vêtements. À Tavenina, la distribution de peluches a offert un moment de pure joie partagée.",
      "L'AOCFM poursuit la collecte et l'achat de livres, de fournitures scolaires, de matériel informatique, de sonorisation et de matériel périscolaire (ballons, jeux).",
    ],
    needs: [
      "Matériel informatique (ordinateur, vidéoprojecteur, imprimante)",
      "Manuels scolaires (maths, histoire-géo, SVT, physique, chimie, dictionnaires…)",
      "Fournitures scolaires (cahiers, crayons, règles, cartables, feuilles…)",
      "Matériel périscolaire et sport (ballons, jeux…)",
    ],
    image: IMG.girlRed,
    gallery: [IMG.girlPurple, IMG.kidsToys, IMG.girlUnicorn, IMG.boyYellow],
  },
];

export const projectsByCategory = (c: ProjectCategory) => PROJECTS.filter((p) => p.category === c);
