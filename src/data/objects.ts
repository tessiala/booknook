import type { ObjectDef } from "../types";
import bougie from "../assets/objets/bougie.jpg";
import cadre from "../assets/objets/cadre.jpg";
import champignons from "../assets/objets/champignons.jpg";
import chat from "../assets/objets/chat.jpg";
import chouette from "../assets/objets/chouette.jpg";
import cristal from "../assets/objets/cristal.jpg";
import dictionnaire from "../assets/objets/dictionnaire.jpg";
import dragon from "../assets/objets/dragon.jpg";
import echele from "../assets/objets/echele.jpg";
import escargot from "../assets/objets/escargot.jpg";
import guirlande from "../assets/objets/guirlande.jpg";
import horloge from "../assets/objets/horloge.jpg";
import lampadaire from "../assets/objets/lampadaire.jpg";
import lanterne from "../assets/objets/lanterne.jpg";
import livresColores from "../assets/objets/livres-colores.jpg";
import monstera from "../assets/objets/monstera.jpg";
import mousse from "../assets/objets/mousse.jpg";
import panneau from "../assets/objets/panneau.jpg";
import pileDeLivres from "../assets/objets/pile-de-livres.jpg";
import plantePetite from "../assets/objets/plante-petite.jpg";
import serreLivre from "../assets/objets/serre-livre.jpg";
import theiere from "../assets/objets/theiere.jpg";

// w = h * 4/3 (images 1024x768), hauteurs choisies pour varier la silhouette
export const OBJECTS: ObjectDef[] = [
  { id: "lampadaire", nom: "Lampadaire", img: lampadaire, h: 150, w: 200 },
  { id: "echelle", nom: "Échelle", img: echele, h: 150, w: 200 },
  { id: "monstera", nom: "Monstera", img: monstera, h: 140, w: 187 },
  { id: "dictionnaire", nom: "Dictionnaire", img: dictionnaire, h: 110, w: 147 },
  { id: "dragon", nom: "Dragon", img: dragon, h: 110, w: 147 },
  { id: "cadre", nom: "Cadre", img: cadre, h: 110, w: 147 },
  { id: "serre-livre", nom: "Serre-livre", img: serreLivre, h: 100, w: 133 },
  { id: "horloge", nom: "Horloge", img: horloge, h: 100, w: 133 },
  { id: "chouette", nom: "Chouette", img: chouette, h: 100, w: 133 },
  { id: "lanterne", nom: "Lanterne", img: lanterne, h: 100, w: 133 },
  { id: "pile-de-livres", nom: "Pile de livres", img: pileDeLivres, h: 90, w: 120 },
  { id: "chat", nom: "Chat", img: chat, h: 90, w: 120 },
  { id: "cristal", nom: "Cristal", img: cristal, h: 90, w: 120 },
  { id: "panneau", nom: "Panneau", img: panneau, h: 90, w: 120 },
  { id: "theiere", nom: "Théière", img: theiere, h: 80, w: 107 },
  { id: "plante-petite", nom: "Petite plante", img: plantePetite, h: 80, w: 107 },
  { id: "bougie", nom: "Bougie", img: bougie, h: 80, w: 107 },
  { id: "livres-colores", nom: "Livres colorés", img: livresColores, h: 85, w: 113 },
  { id: "guirlande", nom: "Guirlande", img: guirlande, h: 70, w: 93 },
  { id: "champignons", nom: "Champignons", img: champignons, h: 70, w: 93 },
  { id: "mousse", nom: "Mousse", img: mousse, h: 60, w: 80 },
  { id: "escargot", nom: "Escargot", img: escargot, h: 60, w: 80 },
];
