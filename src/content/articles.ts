import { IMG, type ImageDef } from "./images";

export interface Article {
  slug: string;
  title: string;
  /** Libellé affiché (DM Mono) */
  dateLabel: string;
  /** Pour le tri (ISO approximatif) */
  sort: string;
  category: string;
  excerpt: string;
  body: string[];
  cover: ImageDef;
  quote?: { text: string; cite: string };
}

/** Articles issus des publications officielles de l'association. */
export const ARTICLES: Article[] = [
  {
    slug: "mission-2026-le-conteneur-arrive-a-tavenina",
    title: "Mission 2026 : le premier conteneur, de la France à Tavenina",
    dateLabel: "Juillet — Sept. 2026",
    sort: "2026-09-11",
    category: "Mission",
    excerpt:
      "2 200 kg de matériel médical et scolaire, de vêtements et même des cloches pour l'église du Sacré-Cœur sont partis le 3 juillet 2026 direction Antsakabary-Tavenina.",
    body: [
      "Ce sont 2 200 kg de matériel médical et scolaire, de vêtements et même des cloches pour l'église du Sacré-Cœur de Tavenina qui sont partis le 3 juillet 2026 direction Antsakabary-Tavenina.",
      "30 août : le conteneur arrive à Antsiranana (Diego Suarez). Nos bénévoles sur place, Jean-Baptiste et Sœur Calistine, partent d'Antsakabary afin de réceptionner le matériel. Il leur faudra trois jours de route pour arriver au port.",
      "Vendredi 4 septembre, le conteneur est enfin déchargé et tout le matériel est transféré dans un camion. Sœur Calistine repart sans attendre en taxi-brousse et moto-taxi, car dans trois jours c'est la rentrée scolaire à Antsakabary.",
      "Samedi 5 septembre, Jean-Baptiste part dans le camion direction Befandriana. Dimanche 6, premier arrêt avec changement de camion : le matériel destiné à la léproserie est mis de côté et partira séparément.",
      "Jeudi 10 septembre, le deuxième camion prend la route de Tavenina puis d'Antsakabary. Vendredi 11, arrivée à Tavenina : les cloches destinées à l'église du Sacré-Cœur de Jésus sont déchargées, tout le village est là pour les accueillir, puis le camion repart vers sa destination finale.",
      "Tout le matériel est déchargé chez les sœurs de la Divine Providence, en attendant d'être réparti entre les écoles et l'hôpital Saint-Fidèle. À Antsohihy, tout est bien arrivé à la léproserie.",
    ],
    cover: IMG.truckBanner,
  },
  {
    slug: "arrivee-des-dons-a-tavenina-antsakabary",
    title: "Arrivée des dons à Tavenina - Antsakabary",
    dateLabel: "Septembre 2026",
    sort: "2026-09-12",
    category: "Mission",
    excerpt:
      "Le camion a parcouru les derniers kilomètres accompagné par les chants de joie des villageois. Merci à tous ceux qui ont fait des dons.",
    body: [
      "C'est avec une grande joie que nous vous annonçons l'arrivée des dons à destination.",
      "Le camion a parcouru les derniers kilomètres accompagné par les chants de joie des villageois.",
      "Merci à tous ceux qui ont fait des dons. Merci à Sœur Calistine pour être allée réceptionner le conteneur malgré la rentrée des classes imminente. Merci à Jean-Baptiste pour avoir fait le body guard tout au long du trajet. Merci à M. Antoine de Padoue pour avoir géré la douane et le débarquement. Merci à M. Léandre pour avoir avancé les fonds nécessaires au débarquement du conteneur. Merci au Père Marc pour toutes ses heures passées au téléphone à orchestrer la logistique.",
      "Merci à tous ceux qui ont chargé et déchargé les camions. Merci à tous ceux qui ont œuvré peu ou prou, de près ou de loin, à ce que tout se passe bien.",
    ],
    cover: IMG.truckLoad,
    quote: { text: "Sans vous rien n'aurait été possible.", cite: "AOCFM" },
  },
  {
    slug: "1er-anniversaire-de-l-aocfm",
    title: "1er anniversaire de l'AOCFM",
    dateLabel: "Sam. 21 nov. 2026 · 18 h 30",
    sort: "2026-11-21",
    category: "Événement",
    excerpt:
      "Messe d'action de grâce en l'église Saint-Antonin de Levens, présidée par Mgr Donatien Francis Randriamalala, évêque d'Ambanja, suivie d'une soirée de gala.",
    body: [
      "À l'occasion du premier anniversaire de l'AOCFM, une messe d'action de grâce aura lieu en l'église Saint-Antonin de Levens.",
      "Présidée par Monseigneur Donatien Francis Randriamalala, évêque d'Ambanja (Madagascar), elle sera animée par le groupe d'animation catholique malgache dirigé par Marco et par la maîtrise de la cathédrale Sainte-Réparate de Nice, dirigée par Antoine Eliot, maître de chapelle. Ils seront accompagnés à l'orgue par Stéphane Eliot, titulaire de la cathédrale Sainte-Réparate de Nice.",
      "La messe sera suivie d'une soirée de gala à l'auditorium Joseph Raybaud (inscription dans la limite des places disponibles).",
    ],
    cover: IMG.choir,
  },
  {
    slug: "nouvelles-de-l-association-28-12-2025",
    title: "Nouvelles de l'association : un incinérateur financé, deux priorités",
    dateLabel: "28 / 12 / 2025",
    sort: "2025-12-28",
    category: "Vie de l'association",
    excerpt:
      "L'AOCFM a rendu visite aux communautés locales de la paroisse Saint-Pons pour récolter des fonds. Le financement d'un incinérateur pour l'hôpital Saint-Fidèle est déjà acquis.",
    body: [
      "L'AOCFM a rendu visite aux communautés locales de la paroisse Saint-Pons afin de récolter des fonds pour aider la communauté d'Antsakabary-Tavenina.",
      "Nous proposons à la vente de la vanille de Madagascar, des stylos, des tote bags, des porte-clefs, des verres… Vous pouvez également nous aider en faisant un don ou en adhérant à l'association. Si vous nous avez ratés à L'Abadie, Saint-André-de-la-Roche, Tourrette-Levens, Aspremont ou Levens, n'hésitez pas à nous contacter par message : nous pourrons vous faire parvenir le bulletin d'adhésion et le RIB de l'association.",
      "Nous avons d'ores et déjà le financement nécessaire à la construction d'un incinérateur pour l'hôpital Saint-Fidèle d'Antsakabary. Les deux prochains projets à réaliser en priorité sont la reconstruction d'une classe à l'école publique de Tavenina et la construction d'un mur de soutènement à l'école catholique de Tavenina.",
      "Merci de votre générosité.",
    ],
    cover: IMG.goodies,
    quote: {
      text: "Chaque fois que vous l'avez fait à l'un de ces plus petits de mes frères, c'est à moi que vous l'avez fait.",
      cite: "Mt 25, 31-46",
    },
  },
  {
    slug: "nouvelles-de-fideline-15-12-2025",
    title: "Nouvelles de Fidéline",
    dateLabel: "15 / 12 / 2025",
    sort: "2025-12-15",
    category: "Santé",
    excerpt:
      "À la suite de notre appel, un don a permis à Sœur Goretti d'acheter le matériel nécessaire pour soigner Fidéline correctement.",
    body: [
      "À la suite de notre post présentant Fidéline, qui a été frappée par la foudre, nous avons reçu un don qui a permis à Sœur Goretti d'acheter le matériel nécessaire pour la soigner correctement.",
      "Une fois bien emballé, le carton de pansements a été transporté de Befandriana jusqu'à l'hôpital Saint-Fidèle d'Antsakabary par moto-taxi.",
      "L'état de santé de Fidéline s'améliore de jour en jour grâce au travail des soignantes.",
    ],
    cover: IMG.boxesMed,
  },
  {
    slug: "marche-de-noel-de-levens",
    title: "Marché de Noël de Levens : goodies et vanille de Madagascar",
    dateLabel: "14 / 12 / 2025",
    sort: "2025-12-14",
    category: "Vie de l'association",
    excerpt:
      "Invitée par le comité des fêtes, l'association tenait un stand sous la halle du Rivet pour se faire connaître et recevoir des soutiens.",
    body: [
      "Pour nous aider à nous faire connaître, le comité des fêtes nous a invités au marché de Noël de Levens, le dimanche 14 décembre sous la halle du Rivet.",
      "Vous trouverez pour vos achats de Noël des goodies et l'incomparable vanille Bourbon de Madagascar.",
      "Merci à toutes celles et ceux qui sont passés nous voir sur le stand. Pour ceux qui n'ont pas pu se déplacer, vous pouvez nous contacter par e-mail (aocfm06261@gmail.com) ou par Messenger via notre page Facebook.",
    ],
    cover: IMG.vanilla,
  },
  {
    slug: "un-appel-pour-fideline-07-12-2025",
    title: "Un appel à la générosité pour Fidéline",
    dateLabel: "07 / 12 / 2025",
    sort: "2025-12-07",
    category: "Santé",
    excerpt:
      "Une jeune femme de 27 ans, frappée par la foudre, soignée à l'hôpital Saint-Fidèle. Ses revenus ne lui permettent pas de payer ses soins.",
    body: [
      "Voici Fidéline, une jeune femme de 27 ans travaillant comme ménagère, qui a été frappée par la foudre.",
      "Elle a survécu mais elle a été brûlée sur une grande partie du dos et du bras. Elle est actuellement soignée à l'hôpital Saint-Fidèle. Ses revenus ne lui permettent pas de payer les frais pour ses soins et, comme les pansements doivent être faits tous les jours, elle est obligée de rester sur place car elle habite à 18 kilomètres d'Antsakabary.",
      "Nous lançons donc un appel à votre générosité afin de pouvoir lui fournir les soins dont elle a besoin. Merci pour elle.",
    ],
    cover: IMG.hospSign,
  },
  {
    slug: "presentation-de-l-association-au-maire-de-levens",
    title: "Présentation de l'association au maire de Levens",
    dateLabel: "29 / 11 / 2025",
    sort: "2025-11-29",
    category: "Vie de l'association",
    excerpt:
      "Une étape importante : la rencontre avec Monsieur le Maire de Levens et son équipe pour présenter les missions et les projets de l'AOCFM.",
    body: [
      "Aujourd'hui, une étape importante pour notre association ! Nous avons eu l'honneur de rencontrer Monsieur le Maire de Levens, M. Antoine Véran, et son équipe, notamment l'adjointe déléguée à l'éducation, Mme Ghislaine Bicini, et la conseillère déléguée au culte, Mme Jeannine Planel.",
      "L'objectif de cette rencontre était de leur présenter en détail notre association, nos missions et nos projets futurs d'entraide et de collaboration.",
      "Nous sommes très reconnaissants pour leur écoute attentive et leur intérêt pour notre démarche !",
    ],
    cover: IMG.levens,
  },
  {
    slug: "naissance-de-l-association",
    title: "La genèse de l'AOCFM : un voyage humain au cœur de Madagascar",
    dateLabel: "Octobre 2025",
    sort: "2025-10-20",
    category: "Histoire",
    excerpt:
      "L'aventure de l'AOCFM n'est pas née d'une idée abstraite, mais d'une émotion profonde, forgée sur les routes de l'impossible et au contact d'un peuple extraordinaire.",
    body: [
      "C'est en juin 2025 que notre vicaire, le Père Marc Tongalahy, a émis le souhait que des paroissiens de Saint-Pons (diocèse de Nice) l'accompagnent à Madagascar pour la dédicace de la nouvelle église de Tavenina, dédiée au Sacré-Cœur. Sans hésiter, nous avons répondu à l'appel.",
      "En octobre 2025, l'aventure commence. La réalité de la pauvreté s'intensifie à mesure que nous nous enfonçons dans les terres. Les routes sont quasi inexistantes, les bâtiments délabrés, il y a peu ou pas d'accès à l'eau potable et à l'électricité. La route de 113 km entre Befandriana et Tavenina est un véritable périple : 9 heures en 4×4, 7 heures en moto.",
      "Vendredi 17 octobre, à 22 h, il fait nuit noire. Nous arrivons enfin à Tavenina. Par dizaines, les habitants sortent dans les rues du village pour nous accueillir : des hommes, des femmes, des enfants de tout âge qui chantent et qui dansent. La fatigue du voyage disparaît devant tant d'enthousiasme.",
      "La dédicace de l'église au Sacré-Cœur de Jésus est un grand moment de joie et de ferveur, réunissant plus de 1 000 personnes. Le lendemain, nous visitons l'hôpital Saint-Fidèle et l'école publique de Tavenina : un accès aux soins difficile malgré le dévouement du personnel, des classes surchargées jusqu'à 100 élèves par professeur.",
      "Nos cœurs se serrent et, sans nous concerter, une même pensée nous anime : il faut faire quelque chose. Le soir, notre décision est prise : dès notre retour en France, nous créerons une association pour venir en aide à ce peuple malgache qui manque de tout mais qui fait avec ce qu'il a, toujours dans le partage, la joie et l'espérance.",
      "Sur le chemin du retour, nous cherchons un nom. Pourquoi ne pas utiliser nos initiales ? C, F, O, et comme c'est grâce au Père Marc que nous sommes là, nous ajoutons un M. Et le « A » ? Bien évidemment pour ANDRIAMANITRA, « Dieu » en malgache.",
    ],
    cover: IMG.nightCrowd,
    quote: { text: "Il faut faire quelque chose.", cite: "Océane, Françoise et Christian" },
  },
];

export const ARTICLE_CATEGORIES = Array.from(new Set(ARTICLES.map((a) => a.category)));

export const sortedArticles = [...ARTICLES].sort((a, b) => (a.sort < b.sort ? 1 : -1));
