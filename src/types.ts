export type DishCategory = 'starters' | 'mains' | 'desserts' | 'drinks';

export interface MenuItem {
  id: string;
  name: string;
  category: DishCategory;
  price: number;
  sensoryDescription: string;
  ingredients: string[];
  winePairing: string;
  chefNotes: string;
  image: string;
  calories?: number;
}

export interface Review {
  id: string;
  author: string;
  source: string;
  rating: number;
  quote: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'dish' | 'ambiance' | 'craft';
  image: string;
}

export interface TableBooking {
  tableId: string;
  name: string;
  capacity: number;
  description: string;
  x: number; // For interactive dining map
  y: number;
  tier: 'VIP Gold' | 'Sommelier Table' | 'Chef\'s Hearth';
  perks: string[];
}
