import type { ImageDef } from "./images";
import { IMG } from "./images";

/** Informations officielles vérifiées (aocfm.com). Aucune coordonnée bancaire n'est publiée ici. */
export const SITE = {
  name: "AOCFM",
  fullName: "Association d'Obédience Catholique Franco-Malgache",
  tagline: "Foi · Santé · Éducation",
  slogan: "Ensemble, faisons grandir l'espérance.",
  object:
    "L'association a pour objet la levée de fonds pour des actions à caractère humanitaire (santé et éducation) au profit du district missionnaire d'Antsakabary (diocèse d'Ambanja).",
  email: "aocfm06261@gmail.com",
  address: { street: "10 avenue Charles David", city: "06670 LEVENS", country: "France" },
  membershipPdf: "https://www.aocfm.com/_files/ugd/5a5f2d_bcf466070223497e98e921db56847204.pdf",
  legacySite: "https://www.aocfm.com",
  membersPage: "https://www.aocfm.com/les-membres-de-l-association",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61583460338499",
    instagram: "https://www.instagram.com/asso_obedience_catho_fm/",
    tiktok: "https://www.tiktok.com/@asso.obedience.catho.f.m",
  },
  taxNote: "Dons déductibles, reçu fiscal sur demande.",
} as const;

export const NAV = [
  { to: "/", label: "Accueil" },
  { to: "/a-propos", label: "L'association" },
  { to: "/engagements", label: "Nos engagements" },
  { to: "/actions", label: "Nos actions" },
  { to: "/actualites", label: "Actualités" },
  { to: "/galerie", label: "Galerie" },
  { to: "/contact", label: "Contact" },
] as const;

export interface Commitment {
  slug: "foi" | "sante" | "education";
  number: string;
  title: string;
  kicker: string;
  intro: string;
  objective: string;
  description: string[];
  actions: string[];
  image: ImageDef;
  secondary: ImageDef[];
  tone: string;
}

export const COMMITMENTS: Commitment[] = [
  {
    slug: "foi",
    number: "01",
    title: "Foi",
    kicker: "Accompagner et soutenir la vie spirituelle",
    intro:
      "Soutenir la paroisse Sainte-Croix, du diocèse d'Ambanja, et les communautés qui la composent.",
    objective:
      "La paroisse Sainte-Croix est composée des communes d'Antsakabary-Tavenina, Maroadabo, Ankarongana, Ambolidibe-est, Benara, Matsondakana et Belalona.",
    description: [
      "En octobre 2025, plus de mille personnes, venues à pied, en moto ou en charrette, ont participé à la dédicace de l'église du Sacré-Cœur de Tavenina, présidée par Monseigneur Donatien Francis Randriamalala, évêque d'Ambanja. Danses, chants et ferveur ont rappelé aux visiteurs français le sens du mot « célébration ».",
      "L'AOCFM prolonge le lien né entre la paroisse Saint-Pons (diocèse de Nice) et la paroisse Sainte-Croix (diocèse d'Ambanja) : échanges, entraide et attention portée aux lieux où la foi s'est enracinée, comme Notre-Dame de la Divine Providence, première église du village.",
    ],
    actions: [
      "Aide à la préservation et/ou à la restauration du patrimoine religieux.",
      "Collecte et/ou achat de matériel liturgique.",
      "Aide aux mouvements de jeunes catholiques.",
      "Échange entre les paroisses de Saint-Pons (diocèse de Nice) et de Sainte-Croix (diocèse d'Ambanja, Tavenina-Antsakabary).",
    ],
    image: IMG.churchMountains,
    secondary: [IMG.chapelInterior, IMG.massAltar, IMG.bellTower],
    tone: "bg-night text-ivory",
  },
  {
    slug: "sante",
    number: "02",
    title: "Santé",
    kicker: "Soutenir les soins au plus près des villages",
    intro: "Soutenir les hôpitaux et dispensaires du district missionnaire d'Antsakabary.",
    objective:
      "L'hôpital Saint-Fidèle d'Antsakabary assure consultations externes, hospitalisation et maternité. Le premier médecin se trouve à 130 km.",
    description: [
      "Créé en 1965, l'hôpital Saint-Fidèle est aujourd'hui placé sous la responsabilité des sœurs de la Divine Providence. La population lui accorde toute sa confiance, mais les bâtiments sont vétustes et le personnel travaille avec très peu de moyens.",
      "Quand une intervention chirurgicale est nécessaire, 113 km de route secondaire séparent l'hôpital du centre de référence de Befandriana : 7 à 9 heures en saison sèche, et à pied en saison des pluies.",
    ],
    actions: [
      "Collecte et/ou achat de matériel auprès des professionnels de santé et fournisseurs.",
      "Organisation d'opérations de prévention et de santé publique avec des médecins et infirmiers.",
      "Fourniture d'un soutien actif pour l'amélioration du quotidien dans ces structures.",
    ],
    image: IMG.hospital2,
    secondary: [IMG.maternity, IMG.consult, IMG.boxesMed],
    tone: "bg-sand text-night",
  },
  {
    slug: "education",
    number: "03",
    title: "Éducation",
    kicker: "Offrir de meilleures conditions d'apprentissage",
    intro: "Soutenir les établissements scolaires du district d'Antsakabary-Tavenina.",
    objective:
      "Des classes surchargées, jusqu'à 100 élèves par professeur, dans des bâtiments en piteux état : portes cassées, toits percés, bancs usés.",
    description: [
      "En 2023, bien avant l'AOCFM, le Père Marc Tongalahy a entrepris, grâce à la vente de vanille et à l'aide des paroissiens de Saint-Pons, de restaurer l'école publique de Tavenina. L'AOCFM a décidé de prendre le relais.",
      "Reconstruire une salle de classe entièrement détruite, restaurer les toitures, consolider le terre-plein de l'école catholique, fournir manuels, cahiers et matériel : autant de gestes concrets pour que les élèves apprennent dans de meilleures conditions.",
    ],
    actions: [
      "Collecte et/ou achat de livres et matériels scolaires.",
      "Collecte et/ou achat de matériel périscolaire (sports, jeux, actions culturelles).",
      "Mise en place de groupes de prévention et de sensibilisation aux comportements à risques.",
    ],
    image: IMG.schoolFlag,
    secondary: [IMG.pupilsDesk, IMG.classroomEmpty, IMG.childrenSitting],
    tone: "bg-ivory text-night",
  },
];

export const VALUES = [
  { key: "foi", title: "Foi", text: "Puiser dans l'Évangile la force d'agir et de servir." },
  { key: "solidarite", title: "Solidarité", text: "Partager ce que nous avons, de la France à Madagascar." },
  { key: "fraternite", title: "Fraternité", text: "Reconnaître en chacun un frère, une sœur." },
  { key: "engagement", title: "Engagement", text: "Transparence, bénévolat et écoute des communautés." },
  { key: "esperance", title: "Espérance", text: "Croire en des lendemains meilleurs, et les préparer." },
] as const;

/** Repères authentiques tirés des pages et publications de l'association. */
export const LANDMARKS = [
  { value: "1965", label: "Création de l'hôpital Saint-Fidèle d'Antsakabary" },
  { value: "113 km", label: "De route secondaire jusqu'au centre de référence de Befandriana" },
  { value: "+1 000", label: "Personnes à la dédicace de l'église du Sacré-Cœur, octobre 2025" },
  { value: "2 200 kg", label: "De matériel médical et scolaire expédiés en juillet 2026" },
];

export const PRINCIPLES = [
  {
    title: "Transparence",
    text: "AOCFM croit en l'importance de la transparence pour instaurer confiance et crédibilité : partager ouvertement les rapports financiers, les résultats des programmes et les processus décisionnels avec les parties prenantes.",
  },
  {
    title: "Bénévolat",
    text: "Les bénévoles sont essentiels pour notre association : leur dévouement et leurs compétences diverses renforcent sa capacité à remplir sa mission et favorisent un sentiment d'implication et de responsabilité locales.",
  },
  {
    title: "Communauté",
    text: "Prendre en compte les besoins de la communauté locale, dialoguer avec ses membres et intégrer leurs retours, pour que les programmes soient pertinents, efficaces et adaptés au contexte unique de chaque village.",
  },
];

export const TIMELINE = [
  {
    date: "Juin 2025",
    title: "L'appel du Père Marc",
    text: "Le vicaire, le Père Marc Tongalahy, souhaite que des paroissiens de Saint-Pons (diocèse de Nice) l'accompagnent à Madagascar pour la dédicace de la nouvelle église de Tavenina, dédiée au Sacré-Cœur.",
  },
  {
    date: "Octobre 2025",
    title: "Tavenina, la rencontre",
    text: "113 km séparent Befandriana de Tavenina : 9 heures en 4×4, 7 heures en moto. À 22 h, des dizaines d'habitants chantent et dansent pour accueillir les voyageurs. Le lendemain, visite de l'hôpital Saint-Fidèle et de l'école publique.",
  },
  {
    date: "Le soir même",
    title: "Une décision",
    text: "Face à des soins difficiles d'accès et à des classes en piteux état, une même pensée anime le groupe : « Il faut faire quelque chose. » Dès le retour en France, une association sera créée.",
  },
  {
    date: "Un nom",
    title: "A.O.C.F.M.",
    text: "C, F, O, rejoints par un M pour le Père Marc. Et le « A » ? Andriamanitra, « Dieu » en malgache.",
  },
];

export const TEAM = [
  {
    name: "Père Marc Tongalahy",
    role: "Vicaire de la paroisse Saint-Pons — à l'origine du voyage à Tavenina et de la restauration de l'école publique en 2023",
  },
  {
    name: "Océane, Françoise et Christian",
    role: "Voyageurs d'octobre 2025, à l'origine de la création de l'association",
  },
  {
    name: "Sœur Calistine",
    role: "Bénévole à Madagascar — a réceptionné le conteneur à Antsiranana malgré la rentrée scolaire imminente",
  },
  {
    name: "Jean-Baptiste",
    role: "Bénévole à Madagascar — a accompagné le chargement tout au long du trajet",
  },
];
