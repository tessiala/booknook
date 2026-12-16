import type { NookDef } from "../types";
import nookSorcier from "../assets/nooks/nook-sorcier.jpg";
import nookSalon from "../assets/nooks/nook-salon.jpg";
import nookNeon from "../assets/nooks/nook-neon.jpg";
import nookSerre from "../assets/nooks/nook-serre.jpg";
import nookParis from "../assets/nooks/nook-paris.jpg";
import nookNoel from "../assets/nooks/nook-noel.jpg";
import nookLibrairieChouette from "../assets/nooks/nook-librairie-chouette.jpg";
import nookSakura from "../assets/nooks/nook-sakura.jpg";
import nookJardinCafe from "../assets/nooks/nook-jardin-cafe.jpg";
import nookColmar from "../assets/nooks/nook-colmar.jpg";
import nookNotreDame from "../assets/nooks/nook-notre-dame.jpg";
import nookRueNoel from "../assets/nooks/nook-rue-noel.jpg";
import nookRuelleMagique from "../assets/nooks/nook-ruelle-magique.jpg";
import nookRueAncienne from "../assets/nooks/nook-rue-ancienne.jpg";

export const NOOKS: NookDef[] = [
  { id: "fantasy", nom: "Allée du sorcier", img: nookSorcier },
  { id: "cozy", nom: "Salon de lecture", img: nookSalon },
  { id: "neon", nom: "Ruelle néon", img: nookNeon },
  { id: "greenhouse", nom: "Serre botanique", img: nookSerre },
  { id: "paris", nom: "Rue parisienne", img: nookParis },
  { id: "christmas", nom: "Village de Noël", img: nookNoel },
  { id: "owl-bookstore", nom: "Librairie de la chouette", img: nookLibrairieChouette },
  { id: "sakura", nom: "Sakura tombante", img: nookSakura },
  { id: "cafe-garden", nom: "Jardin du café", img: nookJardinCafe },
  { id: "colmar", nom: "Ville de Colmar", img: nookColmar },
  { id: "notre-dame", nom: "Notre-Dame de Paris", img: nookNotreDame },
  { id: "christmas-street", nom: "Rue de Noël", img: nookRueNoel },
  { id: "magic-alley", nom: "Ruelle magique de nuit", img: nookRuelleMagique },
  { id: "ancient-street", nom: "Rue ancienne mystérieuse", img: nookRueAncienne },
];
