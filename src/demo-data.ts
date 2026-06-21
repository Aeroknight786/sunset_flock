export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  tags: string[];
};

export type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};

export type Table = {
  id: string;
  label: string;
  capacity: number;
  section: string;
};

export type Venue = {
  name: string;
  shortName: string;
  slug: string;
  city: string;
  depositPercent: number;
  tagline: string;
  promise: string;
};

export const venue: Venue = {
  name: 'The Barrel Room',
  shortName: 'Barrel Room',
  slug: 'the-barrel-room',
  city: 'Bengaluru',
  depositPercent: 75,
  tagline: 'Queue, pre-order, and arrive at a table that is already moving.',
  promise:
    'A phone-first waiting-room flow for high-demand restaurants: guests join from a QR, build a shared pre-order, and staff run the floor from one queue board.',
};

export const tables: Table[] = [
  { id: 'table-t1', label: 'T1', capacity: 2, section: 'Bar' },
  { id: 'table-t2', label: 'T2', capacity: 2, section: 'Bar' },
  { id: 'table-t3', label: 'T3', capacity: 4, section: 'Indoor' },
  { id: 'table-t4', label: 'T4', capacity: 4, section: 'Indoor' },
  { id: 'table-r1', label: 'R1', capacity: 4, section: 'Rooftop' },
  { id: 'table-r2', label: 'R2', capacity: 6, section: 'Rooftop' },
];

export const menuCategories: MenuCategory[] = [
  {
    id: 'drinks',
    name: 'Drinks',
    items: [
      {
        id: 'kingfisher-premium',
        name: 'Kingfisher Premium 650ml',
        description: 'A familiar first round for the table.',
        price: 325,
        tags: ['beer', 'popular'],
      },
      {
        id: 'old-monk-cola',
        name: 'Old Monk + Cola',
        description: 'House-poured rum and cola, built for quick service.',
        price: 378,
        tags: ['classic'],
      },
      {
        id: 'craft-ipa',
        name: 'Craft IPA 500ml',
        description: 'Citrus-forward tap pour with a bitter finish.',
        price: 502,
        tags: ['craft'],
      },
      {
        id: 'fresh-lime-soda',
        name: 'Fresh Lime Soda',
        description: 'Sweet, salted, or mixed.',
        price: 95,
        tags: ['zero-proof'],
      },
    ],
  },
  {
    id: 'starters',
    name: 'Starters',
    items: [
      {
        id: 'chicken-65',
        name: 'Chicken 65',
        description: 'Crisp fried chicken with curry leaf and chilli.',
        price: 294,
        tags: ['spicy'],
      },
      {
        id: 'paneer-tikka',
        name: 'Paneer Tikka',
        description: 'Charred paneer, peppers, and mint chutney.',
        price: 252,
        tags: ['veg'],
      },
      {
        id: 'nachos-salsa',
        name: 'Nachos with Salsa',
        description: 'Corn chips, tomato salsa, jalapeno, and crema.',
        price: 189,
        tags: ['shareable'],
      },
    ],
  },
];

export function getMenuItem(itemId: string): MenuItem | null {
  for (const category of menuCategories) {
    const item = category.items.find((candidate) => candidate.id === itemId);
    if (item) return item;
  }
  return null;
}
