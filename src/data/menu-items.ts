export type MenuCategory = 'Salads' | 'Main dishes' | 'Soups' | 'Drinks';

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  preparationTimeMinutes: number;
  image: number;
};

const placeholderPhotos = {
  salads: require('../../assets/images/menu/salads.png'),
  mainDishes: require('../../assets/images/menu/main-dishes.png'),
  soups: require('../../assets/images/menu/soups.png'),
  drinks: require('../../assets/images/menu/drinks.png'),
};

export const menuCategories: MenuCategory[] = ['Salads', 'Main dishes', 'Soups', 'Drinks'];

export const menuItems: MenuItem[] = [
  {
    id: 'achichuk-salad',
    name: 'Achichuk salad',
    category: 'Salads',
    price: 25000,
    description: 'Fresh tomatoes and onions with herbs.',
    preparationTimeMinutes: 10,
    image: placeholderPhotos.salads,
  },
  {
    id: 'shakarob-salad',
    name: 'Shakarob salad',
    category: 'Salads',
    price: 25000,
    description: 'Thinly sliced tomatoes and onions.',
    preparationTimeMinutes: 10,
    image: placeholderPhotos.salads,
  },
  {
    id: 'vegetable-salad',
    name: 'Vegetable salad',
    category: 'Salads',
    price: 30000,
    description: 'A crisp mix of seasonal vegetables.',
    preparationTimeMinutes: 10,
    image: placeholderPhotos.salads,
  },
  {
    id: 'tashkent-plov',
    name: 'Tashkent plov',
    category: 'Main dishes',
    price: 65000,
    description: 'Rice, tender beef, carrots, and spices.',
    preparationTimeMinutes: 60,
    image: placeholderPhotos.mainDishes,
  },
  {
    id: 'lagman',
    name: 'Lagman',
    category: 'Main dishes',
    price: 50000,
    description: 'Hand-pulled noodles with beef and vegetables.',
    preparationTimeMinutes: 25,
    image: placeholderPhotos.mainDishes,
  },
  {
    id: 'manti',
    name: 'Manti (5 pcs)',
    category: 'Main dishes',
    price: 45000,
    description: 'Steamed dumplings filled with seasoned beef.',
    preparationTimeMinutes: 40,
    image: placeholderPhotos.mainDishes,
  },
  {
    id: 'shashlik',
    name: 'Shashlik',
    category: 'Main dishes',
    price: 40000,
    description: 'Grilled skewers with traditional spices.',
    preparationTimeMinutes: 20,
    image: placeholderPhotos.mainDishes,
  },
  {
    id: 'shurpa',
    name: 'Shurpa',
    category: 'Soups',
    price: 40000,
    description: 'A hearty broth with meat and vegetables.',
    preparationTimeMinutes: 30,
    image: placeholderPhotos.soups,
  },
  {
    id: 'green-tea',
    name: 'Green tea (pot)',
    category: 'Drinks',
    price: 15000,
    description: 'A pot of freshly brewed green tea.',
    preparationTimeMinutes: 5,
    image: placeholderPhotos.drinks,
  },
  {
    id: 'compote',
    name: 'Compote',
    category: 'Drinks',
    price: 12000,
    description: 'A refreshing fruit drink.',
    preparationTimeMinutes: 5,
    image: placeholderPhotos.drinks,
  },
];

export function formatPrice(price: number): string {
  return `${price.toLocaleString('en-US').replace(/,/g, ' ')} UZS`;
}
