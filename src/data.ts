import { MenuItem, Review, GalleryItem, TableBooking } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: 'Wagyu A5 under Amber Veil',
    category: 'mains',
    price: 185,
    sensoryDescription: 'Slow-cooked Miyazaki Wagyu beef with a delicate parsnip puree, dark Périgord truffle shavings, and micro-herbs, crowned under a fine dome of smoke and edible gold leaf.',
    ingredients: ['Wagyu A5 beef', 'Périgord Truffle', 'Parsnip Purée', 'Edible Gold Leaf', 'Smoked Oak'],
    winePairing: 'Romanée-Conti Grand Cru, 2015',
    chefNotes: 'The woodsmoke is captured at exactly 65°C to highlight the intense fat marbling of the Miyazaki beef.',
    image: '/src/assets/images/aurum_dish_1780591744748.png'
  },
  {
    id: 's1',
    name: 'Oyster Essence & Caviar Pearl',
    category: 'starters',
    price: 75,
    sensoryDescription: 'Chilled Brittany oysters bathed in a sea cucumber water emulsion, crowned with Royal Osetra caviar and citrus foam.',
    ingredients: ['Brittany Oyster', 'Osetra Caviar', 'Sea Cucumber Emulsion', 'Bergamot Foam', 'Samphire'],
    winePairing: 'Dom Pérignon Plénitude 2, 2004',
    chefNotes: 'Served at exactly 4°C to release the saline burst of pure ocean freshness.',
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 's2',
    name: 'Foie Gras & Fig Alchemist',
    category: 'starters',
    price: 90,
    sensoryDescription: 'Pan-seared duck liver paired with dehydrated black mission figs, reduced vintage Port infusion, and a delicate ginger-scented crisp.',
    ingredients: ['Duck Foie Gras', 'Mission Figs', 'Vintage Port Wine', 'Ginger Crisp', 'Edible Flowers'],
    winePairing: 'Château d\'Yquem Sauternes, 2011',
    chefNotes: 'A careful pairing of sweet and rich elements with a micro-crisp for contrasting tactile texture.',
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'm2',
    name: 'Atlantic Halibut on Jade Embers',
    category: 'mains',
    price: 135,
    sensoryDescription: 'Wild Norwegian halibut poached gently in seaweed butter, flanked by young asparagus tips and an exquisite chervil jade oil sauce.',
    ingredients: ['Wild Halibut', 'Seaweed Butter', 'Sturgeon Caviar', 'Asparagus', 'Jade Herb Oil'],
    winePairing: 'Krug Clos d\'Ambonnay, 2002',
    chefNotes: 'Poached in butter at 52°C to create a texture that replicates velvet on the tongue.',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'm3',
    name: 'Deconstructed Forest Quail',
    category: 'mains',
    price: 120,
    sensoryDescription: 'Herb-encrusted quail breasts with wild mushroom pâté, crispy shallot nests, and high-altitude wild chokeberry reduction.',
    ingredients: ['Wild Quail', 'Chanterelles', 'Wild Chokeberry', 'Morel Jus', 'Thyme oil'],
    winePairing: 'Gevrey-Chambertin Premiere Cru, 2018',
    chefNotes: 'Inspired by a morning foraging walk through the Jura mountains.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'd1',
    name: 'The Golden Egg of Valrhona',
    category: 'desserts',
    price: 65,
    sensoryDescription: 'A delicate spherical hollow shell of 70% dark Valrhona Grand Cru chocolate, dissolving with hot espresso caramel to reveal a heart of white truffle mousse.',
    ingredients: ['Valrhona Chocolate', 'White Truffle', 'Tahitian Vanilla Bean', 'Gold Dust', 'Espresso Caramel'],
    winePairing: 'Taylor\'s Single Harvest Tawny Port, 1974',
    chefNotes: 'The shell is exactly 1.2 millimeters thick to ensure a perfectly symmetric collapse when the warm caramel is poured.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'd2',
    name: 'Saffron & Pear Celestial',
    category: 'desserts',
    price: 55,
    sensoryDescription: 'Saffron-infused poached pear served on almond financier biscuit crumble, topped with dry-iced cardamon smoke.',
    ingredients: ['Anjou Pear', 'Iranian Saffron', 'Cardamom Smoke', 'Almond Financier', 'Gold Flakes'],
    winePairing: 'Tokaji Aszú 6 Puttonyos, 2013',
    chefNotes: 'The cardamon smoke is released at the table to evoke olfactory notes of ancient Silk Road trade routes.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'dr1',
    name: 'Aurum elixir No. 9',
    category: 'drinks',
    price: 45,
    sensoryDescription: 'A transcendent infusion of high-mountain oolong tea, aged honey, carbonated crystal mineral water, and 24-karat edible gold dust suspension.',
    ingredients: ['Aged Oolong', 'Linden Honey', 'Saffron Oil', 'Suspended Gold Dust', 'Cold Distilled Citron'],
    winePairing: 'Served as an individual masterpiece',
    chefNotes: 'Designed to elevate sensory reception between savory course transition points.',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=800'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Jean-Luc Moreau',
    source: 'The Michelin Guide Inspector',
    rating: 5,
    quote: 'At AURUM, theatre meets taste in an unprecedented triumph. The Wagyu under Amber Veil is easily the single most accomplished dish created this decade.',
    date: 'April 2026'
  },
  {
    id: 'r2',
    author: 'Clara Sterling',
    source: 'The New York Times',
    rating: 5,
    quote: 'Elegant, mysterious, and intellectually stimulating. AURUM operates at a plane of luxury where food is no longer dining — it is transcendental art.',
    date: 'January 2026'
  },
  {
    id: 'r3',
    author: 'Hidetoshi Sato',
    source: 'Tokyo Culinary Review',
    rating: 5,
    quote: 'The precision of temperature controls and aromatic dispersion here borders on the molecular divine. A masterclass in spiritual hospitality.',
    date: 'May 2026'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'The Alchemist\'s Plating',
    subtitle: 'Precision plating at the pass',
    category: 'craft',
    image: '/src/assets/images/aurum_chef_1780591715354.png'
  },
  {
    id: 'g2',
    title: 'The Golden Canopy',
    subtitle: 'A sanctuary of quiet opulence',
    category: 'ambiance',
    image: '/src/assets/images/aurum_dining_1780591730390.png'
  },
  {
    id: 'g3',
    title: 'Wagyu A5 Golden Searing',
    subtitle: 'Where flame and fat harmonize',
    category: 'dish',
    image: '/src/assets/images/aurum_dish_1780591744748.png'
  },
  {
    id: 'g4',
    title: 'Oyster Shucking Rituals',
    subtitle: 'Harvested at dawn from Brittany',
    category: 'craft',
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'g5',
    title: 'The Wine Vault',
    subtitle: 'Decades of liquid heritage',
    category: 'ambiance',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'g6',
    title: 'Dessert Architecture',
    subtitle: 'Structural chocolate tempering',
    category: 'dish',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=1200'
  }
];

export const TABLE_BOOKINGS: TableBooking[] = [
  {
    tableId: 't1',
    name: 'The Golden Hearth',
    capacity: 2,
    description: 'Positioned directly opposite the open woodfired flame. Feel the heat of creation, with custom courses served directly by Chef Antoine.',
    x: 25,
    y: 35,
    tier: 'Chef\'s Hearth',
    perks: ['Personal interaction with Chef Antoine', 'Exclusive over-the-hearth course', 'Bespoke custom knife selection']
  },
  {
    tableId: 't2',
    name: 'Sommelier\'s Alcove',
    capacity: 4,
    description: 'Secluded in our private climate-controlled cellar. Surround yourself with 12,000 vintage labels with personalized pairings for each individual bite.',
    x: 50,
    y: 65,
    tier: 'Sommelier Table',
    perks: ['Guided estate pairing by Head Sommelier', 'Ultra-rare reserve vintages poured', 'Private cellar acoustic bubble']
  },
  {
    tableId: 't3',
    name: 'The Imperial Vault',
    capacity: 2,
    description: 'Suspended above the central atrium. Underneath a brilliant kinetic gold-leaf chandelier, offering the perfect view of AURUM\'s ambient pulse.',
    x: 75,
    y: 30,
    tier: 'VIP Gold',
    perks: ['Panoramic gallery view', '24k gold-rimmed exclusive dinnerware', 'Prestige Champagne reception']
  }
];
