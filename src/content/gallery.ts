import { IMG, type ImageDef } from "./images";

export const GALLERY_CATEGORIES = [
  "Madagascar",
  "Communautés",
  "Églises et spiritualité",
  "Éducation",
  "Santé",
  "Missions humanitaires",
] as const;
export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export const GALLERY_ALBUMS = [
  "Naissance de l'association",
  "Première église de Tavenina",
  "École publique de Tavenina",
  "Hôpital Saint-Fidèle",
  "Distribution de peluches",
  "Mission 2026",
] as const;
export type GalleryAlbum = (typeof GALLERY_ALBUMS)[number];

export interface GalleryItem {
  image: ImageDef;
  category: string;
  album: string;
  caption: string;
}

const g = (image: ImageDef, category: GalleryCategory, album: GalleryAlbum, caption: string): GalleryItem => ({
  image,
  category,
  album,
  caption,
});

export const GALLERY: GalleryItem[] = [
  g(IMG.schoolFlag, "Éducation", "École publique de Tavenina", "Les élèves autour du drapeau malgache"),
  g(IMG.churchMountains, "Églises et spiritualité", "Naissance de l'association", "L'église de Tavenina au pied des montagnes"),
  g(IMG.girlRed, "Communautés", "Distribution de peluches", "Un sourire à Tavenina"),
  g(IMG.hospital2, "Santé", "Hôpital Saint-Fidèle", "L'hôpital Saint-Fidèle d'Antsakabary"),
  g(IMG.truckBanner, "Missions humanitaires", "Mission 2026", "Départ du conteneur"),
  g(IMG.lemurs, "Madagascar", "Naissance de l'association", "Lémuriens catta"),
  g(IMG.chapelInterior, "Églises et spiritualité", "Première église de Tavenina", "Intérieur de la chapelle"),
  g(IMG.pupilsDesk, "Éducation", "École publique de Tavenina", "En classe, serrés sur les bancs"),
  g(IMG.hut, "Madagascar", "Naissance de l'association", "Maison au toit de chaume"),
  g(IMG.girlPurple, "Communautés", "Distribution de peluches", "Une peluche violette"),
  g(IMG.maternity, "Santé", "Hôpital Saint-Fidèle", "La maternité"),
  g(IMG.truckLoad, "Missions humanitaires", "Mission 2026", "Le camion est chargé en France"),
  g(IMG.sunset, "Madagascar", "Naissance de l'association", "Coucher de soleil sur la côte nord"),
  g(IMG.massAltar, "Églises et spiritualité", "Première église de Tavenina", "La messe à Tavenina"),
  g(IMG.classroomEmpty, "Éducation", "École publique de Tavenina", "Une salle de classe à restaurer"),
  g(IMG.kidsToys, "Communautés", "Distribution de peluches", "Les enfants et leurs peluches"),
  g(IMG.hospSign, "Santé", "Hôpital Saint-Fidèle", "Entrée de l'hôpital"),
  g(IMG.boxesMed, "Missions humanitaires", "Mission 2026", "Du matériel médical prêt à partir"),
  g(IMG.bellTower, "Églises et spiritualité", "Première église de Tavenina", "Beffroi en bois et petite église"),
  g(IMG.schoolMount, "Éducation", "École publique de Tavenina", "Rassemblement devant l'école"),
  g(IMG.girlUnicorn, "Communautés", "Distribution de peluches", "Une licorne en peluche"),
  g(IMG.ward, "Santé", "Hôpital Saint-Fidèle", "Salle d'hospitalisation"),
  g(IMG.wheelchairs, "Missions humanitaires", "Mission 2026", "Fauteuils médicaux collectés"),
  g(IMG.sacredHeart, "Églises et spiritualité", "Naissance de l'association", "Le Sacré-Cœur de Jésus"),
  g(IMG.childrenSitting, "Éducation", "École publique de Tavenina", "Les plus jeunes en rang"),
  g(IMG.nightCrowd, "Communautés", "Naissance de l'association", "Un accueil de nuit à Tavenina"),
  g(IMG.consult, "Santé", "Hôpital Saint-Fidèle", "Devant la salle de consultation"),
  g(IMG.pallet, "Missions humanitaires", "Mission 2026", "Une palette de cartons"),
  g(IMG.choir, "Églises et spiritualité", "Naissance de l'association", "Chorale de jeunes"),
  g(IMG.pupilsColor, "Éducation", "École publique de Tavenina", "Dans la cour de l'école"),
  g(IMG.girlYellow, "Communautés", "Distribution de peluches", "Une peluche jaune"),
  g(IMG.hospital1, "Santé", "Hôpital Saint-Fidèle", "Les bâtiments de l'hôpital"),
  g(IMG.walkers, "Missions humanitaires", "Mission 2026", "Déambulateurs emballés"),
  g(IMG.massPriest, "Églises et spiritualité", "Première église de Tavenina", "Les enfants autour de l'autel"),
  g(IMG.classroom1, "Éducation", "École publique de Tavenina", "Une classe lumineuse"),
  g(IMG.boyYellow, "Communautés", "Distribution de peluches", "Un garçon et sa peluche"),
];

/** Sélection pour la page d'accueil */
export const HOME_GALLERY = [0, 5, 2, 6, 3, 8, 11, 12, 15, 7].map((i) => GALLERY[i]);
