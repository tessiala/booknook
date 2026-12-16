import type { NookDef } from "../types";
import nookSorcier from "../assets/nooks/nook-sorcier.jpg";
import nookSalon from "../assets/nooks/nook-salon.jpg";
import nookNeon from "../assets/nooks/nook-neon.jpg";
import nookSerre from "../assets/nooks/nook-serre.jpg";
import nookParis from "../assets/nooks/nook-paris.jpg";
import nookNoel from "../assets/nooks/nook-noel.jpg";

export const NOOKS: NookDef[] = [
  { id: "fantasy", nom: "Allée du sorcier", img: nookSorcier },
  { id: "cozy", nom: "Salon de lecture", img: nookSalon },
  { id: "neon", nom: "Ruelle néon", img: nookNeon },
  { id: "greenhouse", nom: "Serre botanique", img: nookSerre },
  { id: "paris", nom: "Rue parisienne", img: nookParis },
  { id: "christmas", nom: "Village de Noël", img: nookNoel },
];
