export interface Hadith {
  id: string;
  book: string;
  narrator: string;
  text: string;
}

export interface Dhikr {
  id: string;
  text: string;
  count: number;
}

export interface AdhkarCategory {
  id: string;
  title: string;
  items: Dhikr[];
}

export interface HisnItem {
  id: string;
  category: string;
  title: string;
  text: string;
  reference?: string;
}