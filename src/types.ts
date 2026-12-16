export type BookItem = {
  uid: string;
  type: "book";
  color: string;
  w: number;
  h: number;
  tilt: number;
  band: boolean;
};

export type NookItem = {
  uid: string;
  type: "nook";
  nookId: string;
  nom: string;
  img: string;
  w: number;
  h: number;
};

export type ObjectItem = {
  uid: string;
  type: "object";
  objectId: string;
  nom: string;
  img: string;
  w: number;
  h: number;
};

export type ShelfItem = BookItem | NookItem | ObjectItem;

export type NookDef = {
  id: string;
  nom: string;
  img: string;
};

export type ShelfData = {
  id: string;
  items: ShelfItem[];
};

export type PersistedState = {
  shelves: ShelfData[];
  bgId: string;
};

export type ObjectDef = {
  id: string;
  nom: string;
  img: string;
  w: number;
  h: number;
};

export type Background = {
  id: string;
  nom: string;
  wall: string;
  board: string;
  boardEdge: string;
  txt: string;
  chip: string;
};
