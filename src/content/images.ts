/**
 * Bibliothèque photographique de l'AOCFM.
 *
 * Toutes les photographies proviennent du site officiel actuel de l'association
 * (aocfm.com). Elles sont servies via le CDN d'origine, redimensionnées à la
 * demande. Une image de remplacement locale (SVG intégré) évite toute image cassée.
 *
 * o : orientation — "l" paysage, "p" portrait, "s" carré
 */
export type Orientation = "l" | "p" | "s";

export interface ImageDef {
  id: string;
  alt: string;
  o: Orientation;
}

const CDN = "https://static.wixstatic.com/media";

export const imgUrl = (id: string, w: number, ext: "jpg" | "png" = "jpg") =>
  `${CDN}/${id}/v1/fit/w_${w},h_${w},q_78/aocfm.${ext}`;

export const imgSrcSet = (id: string, widths: number[]) =>
  widths.map((w) => `${imgUrl(id, w)} ${w}w`).join(", ");

export const ratioOf = (o: Orientation) => (o === "l" ? "4 / 3" : o === "p" ? "3 / 4" : "1 / 1");

/** Image de remplacement locale (aucune requête réseau). */
export const FALLBACK_SRC =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1E4568"/><stop offset="1" stop-color="#142B45"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><g fill="none" stroke="#C5A46D" stroke-width="3" opacity=".8"><path d="M400 230v140M355 275h90"/><circle cx="400" cy="300" r="95" opacity=".5"/></g></svg>`,
  );

export const LOGO_ID = "5a5f2d_c3d7e81119b245c3bd65ee0081e80ad9~mv2.png";

const make = (id: string, o: Orientation, alt: string): ImageDef => ({ id: `5a5f2d_${id}`, o, alt });

export const IMG = {
  /* Madagascar & paysages */
  schoolFlag: make(
    "35f0a507e8f84414b1b2fedf7fb30f35~mv2.jpg",
    "l",
    "Élèves rassemblés autour du drapeau malgache devant leur école, au pied des montagnes d'Antsakabary",
  ),
  churchMountains: make(
    "a6c7808ce08542f7901a078e366f5ccc~mv2.jpg",
    "l",
    "L'église jaune de Tavenina dominant la vallée, au pied des montagnes",
  ),
  lemurs: make("b276f485a8d84e419f21242107d50808~mv2.jpg", "p", "Une famille de lémuriens catta dans un arbre à Madagascar"),
  sunset: make("595b40b9b5984f33a44da03a64f934e6~mv2.jpg", "p", "Coucher de soleil sur la mer, côte nord de Madagascar"),
  hut: make("3ca79497d3014922a302f3c2b2d08847~mv2.jpg", "l", "Maison traditionnelle au toit de chaume et charrette, village malgache"),
  nightCrowd: make("64ba1f1bc5874db099d1d752b337b290f000.jpg", "p", "Habitants de Tavenina accueillant les visiteurs de nuit"),
  levens: make("dee5ea2f3aa94890b8e3d2a536682f7e~mv2.jpg", "l", "Village perché dominant la vallée sous un ciel clair"),

  /* Foi */
  yellowChurch: make("5efa7e57d0c64c69a1b46ac16fb0834a~mv2.jpg", "l", "Bâtiment jaune et son clocher sous le ciel bleu de Tavenina"),
  chapelInterior: make("4439308acdcb4039bad00292ccd08c78~mv2.jpg", "l", "Intérieur d'une chapelle simple avec croix, autel et nappe blanche"),
  bellTower: make("25669b300be744799583c02803566eda~mv2.jpg", "l", "Petit édifice religieux et son beffroi en bois, sous un ciel d'orage"),
  massGroup: make("12f8c1d10e2946e6a15dbcbd658bfc03~mv2.jpg", "l", "Visiteurs et fidèles réunis devant l'autel d'une chapelle"),
  massPriest: make("44d5c7a30e55468b94a26c2437c89a39~mv2.jpg", "p", "Célébration de la messe dans la chapelle, enfants autour du prêtre"),
  massSing: make("78d45901f76b4a159813a32e90a5e955~mv2.jpg", "p", "Deux prêtres devant un crucifix pendant la célébration"),
  massAltar: make("c9f0a65624ff4a328b32f2126fbb348e~mv2.jpg", "p", "Messe à l'autel dans la chapelle de Tavenina"),
  sister: make("2187e8664d23458197b60994b9bbd5d8~mv2.jpg", "l", "Une religieuse en prière dans la chapelle"),
  sacredHeart: make("51a9411936304fda91b1d2dd8fa53067~mv2.jpg", "p", "Peinture du Sacré-Cœur de Jésus"),
  choir: make("f7fc669b87ac4127bd9dfcd2747afe59f000.jpg", "l", "Chorale de jeunes en tenue verte pendant une célébration"),

  /* Éducation */
  pupilsDesk: make("70e09dbbb625458faab3dc556795a0ff~mv2.jpg", "l", "Élèves attentifs, serrés derrière leurs bancs en bois"),
  pupilsPortrait: make("39c942f7dbbf40ed80504c0c68db21b3~mv2.jpg", "p", "Élèves en uniforme derrière un banc d'école"),
  pupilsColor: make("6c2cc07fd53f40a586c24cec466c94f9~mv2.jpg", "l", "Élèves de l'école publique de Tavenina dans la cour"),
  childrenSitting: make("71e130f871da4580949f9b8b17345422~mv2.jpg", "p", "Jeunes enfants assis en rang dans la cour de l'école"),
  classroomEmpty: make("e11920bad3c24dcc8039c0944675855f~mv2.jpg", "l", "Salle de classe aux bancs usés, école publique de Tavenina"),
  classroom1: make("0096ca742f4f46ccb213f1a53d12ac4b~mv2.jpg", "l", "Salle de classe lumineuse, école publique de Tavenina"),
  classroom2: make("176b0c28834c493ca05f40a499c5a17d~mv2.jpg", "l", "Salle de classe avec vue sur les montagnes"),
  schoolMount: make("ee2ec09576064e52b9523f6e67be9dcdf003.jpg", "l", "Rassemblement des élèves devant l'école, montagnes à l'horizon"),
  schoolFlag2: make("4be15bc647314fa69ed71716b61a2462~mv2.jpg", "l", "Cérémonie du drapeau à l'école publique de Tavenina"),
  desks: make("4e133bbced034d91ac7492008f36acd1~mv2.jpg", "l", "Rangées de bancs-pupitres en bois dans une classe"),

  /* Santé */
  hospSign: make("69df858001524754ad6f638be318eeaa~mv2.jpg", "p", "Panneau d'entrée de l'hôpital Saint-Fidèle d'Antsakabary"),
  maternity: make("adbdc4dc04ae4b098b5e092bf63ce43e~mv2.jpg", "l", "La maternité Marina Marie de l'hôpital Saint-Fidèle"),
  hospital1: make("0344b7f2747445c4ac4c22cb7dc0560b~mv2.jpg", "l", "Bâtiments de l'hôpital Saint-Fidèle d'Antsakabary"),
  hospital2: make("2d22727372dd4e9982f8cf4fb2df5c2f~mv2.jpg", "l", "Façade de l'hôpital Saint-Fidèle et son jardin"),
  consult: make("23b733efa95c45c8a4f2a0e834fbc9d2~mv2.jpg", "l", "Salle de consultation de l'hôpital Saint-Fidèle et patients en attente"),
  hospVisit: make("40ec5961376f428faa63cac92fdf1688~mv2.jpg", "p", "Visite à l'hôpital Saint-Fidèle d'Antsakabary"),
  ward: make("9972ceab80f94a9abfeb89fd96aeacba~mv2.jpg", "p", "Salle d'hospitalisation de l'hôpital Saint-Fidèle"),
  hospGroup: make("ef4609bb56224d38ad06a2a7711ee49b~mv2.jpg", "l", "Groupe de personnes réunies devant les bâtiments de l'hôpital Saint-Fidèle"),
  bed: make("4a4ddd37317d4104bbfcf63b85113155~mv2.jpg", "p", "Lit d'hospitalisation sous moustiquaire"),
  doctorDoor: make("6f1cfd2692ac43d99a8cc79fed56268b~mv2.jpg", "p", "Porte d'un cabinet de consultation de l'hôpital"),

  /* Missions & conteneur */
  truckLoad: make("3df8a593e55840918e3b562e3d09249c~mv2.jpg", "l", "Chargement du camion en France avant le départ du conteneur"),
  boxesMed: make("44da793eff6443519e30a59ff574dd18~mv2.jpg", "p", "Carton de pansements et de matériel médical préparé pour l'envoi"),
  pallet: make("344767d4ccbb4dfdb5ccbafe54b02e9f~mv2.jpeg", "p", "Palette de cartons de matériel médical et scolaire"),
  wheelchairs: make("66444adcb1b4475f913e4862c5640940~mv2.jpeg", "l", "Fauteuils médicaux collectés pour l'hôpital d'Antsakabary"),
  walkers: make("9de661224d4d4a4f96b5ee1250bcb9bf~mv2.jpg", "p", "Déambulateurs et matériel médical emballés pour l'expédition"),
  truckBanner: make("ace8be76a38d455d99356f9310e64087~mv2.jpg", "l", "Camion de chargement et banderole de l'AOCFM"),
  crutches: make("a9e1c7cead8c434a87d1f1940a0a46ab~mv2.jpg", "p", "Béquilles et matériel de rééducation préparés pour l'envoi"),

  /* Communautés locales */
  girlPurple: make("1bb81344a8a54fa9949336898637536c~mv2.jpg", "p", "Une petite fille souriante serre une peluche violette"),
  girlRed: make("446873a87df945fba240bf6664b7fb89~mv2.jpg", "p", "Une fillette en robe rouge et son sourire, adossée à un mur de terre"),
  girlUnicorn: make("8f5f8e09317a4285a685d4c3d96c60f7~mv2.jpg", "p", "Une jeune fille tenant une peluche licorne"),
  girlYellow: make("98345bb6addb4aaeb97945ffd076db46~mv2.jpg", "p", "Une fillette en robe claire tenant une peluche jaune"),
  kidsToys: make("e020828604ce4317ab9bd167a1470ba0~mv2.jpg", "l", "Enfants du village avec leurs nouvelles peluches"),
  babyGirl: make("5728fab93dac46e3b6e448fd43b1b4f1~mv2.jpg", "l", "Un bébé et une petite fille au village de Tavenina"),
  boyYellow: make("e6149e30c07f4515a864506b913ec9d7~mv2.jpg", "p", "Un garçon serrant une peluche jaune"),

  /* Vie de l'association */
  goodies: make("ac892e13c6374d72a1dfabe1a8b7ea1e~mv2.jpg", "s", "Goodies de l'AOCFM : sacs, bonnet, porte-clés"),
  tote: make("24f0d1e0bf56403f9236a28dbe983a6d~mv2.jpg", "s", "Tote bag aux couleurs de l'AOCFM"),
  vanilla: make("821907ebb77e436d97cb153901f52e0a~mv2.jpg", "s", "Gousses de vanille de Madagascar vendues au profit de l'association"),
  pens: make("9c4f6fc96b5b47b4b347d25809200a3d~mv2.jpg", "s", "Stylos de l'AOCFM"),
} satisfies Record<string, ImageDef>;
