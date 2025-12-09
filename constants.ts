import { MenuItem, Restaurant, UserProfile } from './types';

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'r1',
    name: 'Cafe Coffee Day',
    // Yellow interior, stairs, cafe vibe
    image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=800&auto=format&fit=crop', 
    location: 'Activity plaza, BIMTECH',
    rating: 4.5
  },
  {
    id: 'r2',
    name: 'Bablu Cafe',
    // Lit up night food stall/cafe vibe
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop',
    location: 'Outside Main Campus, BIMTECH',
    rating: 4.8
  },
  {
    id: 'r3',
    name: 'Cafeteria @ BIMTECH',
    // Spacious, busy dining hall
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=800&auto=format&fit=crop',
    location: 'Main Campus, BIMTECH',
    rating: 4.2
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // --- CCD Items (r1) ---
  {
    id: 'ccd_1',
    restaurantId: 'r1',
    name: 'Classic Cappuccino',
    description: 'Espresso with steamed milk and a deep layer of foam.',
    price: 130,
    category: 'COFFEE',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=800&auto=format&fit=crop',
    isPopular: true
  },
  {
    id: 'ccd_2',
    restaurantId: 'r1',
    name: 'Café Mocha',
    description: 'Espresso, chocolate syrup, and steamed milk topped with whipped cream.',
    price: 150,
    category: 'COFFEE',
    image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'ccd_3',
    restaurantId: 'r1',
    name: 'Devil\'s Own',
    description: 'Rich cold coffee with a dollop of ice cream and chocolate sauce.',
    price: 180,
    category: 'COFFEE',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=800&auto=format&fit=crop',
    isPopular: true
  },
  {
    id: 'ccd_4',
    restaurantId: 'r1',
    name: 'Chili Cheese Toast',
    description: 'Crispy toast topped with cheese and green chilies.',
    price: 90,
    category: 'SNACK',
    image: 'https://images.unsplash.com/photo-1625937329188-752eb962f029?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'ccd_5',
    restaurantId: 'r1',
    name: 'Hazelnut Latte',
    description: 'Espresso and steamed milk with roasted hazelnut syrup.',
    price: 160,
    category: 'COFFEE',
    image: 'https://images.unsplash.com/photo-1599398054066-846f28917f38?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'ccd_6',
    restaurantId: 'r1',
    name: 'Chicken Tikka Sandwich',
    description: 'Spiced chicken tikka filling in toasted bread.',
    price: 140,
    category: 'SNACK',
    image: 'https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'ccd_7',
    restaurantId: 'r1',
    name: 'Choco Brownie',
    description: 'Gooey walnut brownie served warm.',
    price: 80,
    category: 'PASTRY',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e304abd?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'ccd_8',
    restaurantId: 'r1',
    name: 'Iced Eskimo',
    description: 'Blended cold coffee with ice cubes.',
    price: 145,
    category: 'COFFEE',
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'ccd_9',
    restaurantId: 'r1',
    name: 'Paneer Tikka Sandwich',
    description: 'Cottage cheese marinated in indian spices.',
    price: 130,
    category: 'SNACK',
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'ccd_10',
    restaurantId: 'r1',
    name: 'Blueberry Muffin',
    description: 'Soft muffin bursting with fresh blueberries.',
    price: 95,
    category: 'PASTRY',
    image: 'https://images.unsplash.com/photo-1558401391-7899b4bd5bbf?q=80&w=800&auto=format&fit=crop'
  },

  // --- Bablu Cafe Items (r2) ---
  {
    id: 'bab_1',
    restaurantId: 'r2',
    name: 'Masala Chai',
    description: 'Authentic spiced Indian tea brewed with milk.',
    price: 20,
    category: 'COFFEE',
    image: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?q=80&w=800&auto=format&fit=crop',
    isPopular: true
  },
  {
    id: 'bab_2',
    restaurantId: 'r2',
    name: 'Veg Puff',
    description: 'Flaky pastry filled with spiced mixed vegetables.',
    price: 25,
    category: 'PASTRY',
    image: 'https://images.unsplash.com/photo-1626505786358-868cb67c2937?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bab_3',
    restaurantId: 'r2',
    name: 'Samosa Chat',
    description: 'Crushed samosa topped with yogurt, chutneys and spices.',
    price: 50,
    category: 'SNACK',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800&auto=format&fit=crop',
    isPopular: true
  },
  {
    id: 'bab_4',
    restaurantId: 'r2',
    name: 'Bread Pakora',
    description: 'Deep fried bread stuffed with potato filling.',
    price: 30,
    category: 'SNACK',
    image: 'https://images.unsplash.com/photo-1606491956689-2ea28c674675?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bab_5',
    restaurantId: 'r2',
    name: 'Maggi Masala',
    description: 'Everyone\'s favorite instant noodles with veggies.',
    price: 50,
    category: 'MEAL',
    image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bab_6',
    restaurantId: 'r2',
    name: 'Aloo Paratha',
    description: 'Stuffed potato flatbread served with butter and pickle.',
    price: 60,
    category: 'MEAL',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bab_7',
    restaurantId: 'r2',
    name: 'Bun Omelette',
    description: 'Fluffy omelette served inside a soft bun.',
    price: 45,
    category: 'SNACK',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bab_8',
    restaurantId: 'r2',
    name: 'Cold Coffee',
    description: 'Desi style thick cold coffee.',
    price: 60,
    category: 'COFFEE',
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bab_9',
    restaurantId: 'r2',
    name: 'Paneer Roll',
    description: 'Spiced cottage cheese wrapped in a paratha.',
    price: 70,
    category: 'SNACK',
    image: 'https://images.unsplash.com/photo-1606471191009-63994c53433b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bab_10',
    restaurantId: 'r2',
    name: 'Gulab Jamun',
    description: 'Soft milk solids dumplings dipped in sugar syrup.',
    price: 30,
    category: 'PASTRY',
    image: 'https://images.unsplash.com/photo-1541746972996-4e0b0f43e073?q=80&w=800&auto=format&fit=crop'
  },

  // --- Bimtech Cafeteria Items (r3) ---
  {
    id: 'bim_1',
    restaurantId: 'r3',
    name: 'Veg Thali',
    description: 'Complete meal with dal, sabzi, roti, rice and salad.',
    price: 120,
    category: 'MEAL',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop',
    isPopular: true
  },
  {
    id: 'bim_2',
    restaurantId: 'r3',
    name: 'Fried Rice',
    description: 'Wok tossed rice with vegetables and soy sauce.',
    price: 90,
    category: 'MEAL',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bim_3',
    restaurantId: 'r3',
    name: 'Hakka Noodles',
    description: 'Stir fried noodles with capsicum, onion and carrots.',
    price: 90,
    category: 'MEAL',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bim_4',
    restaurantId: 'r3',
    name: 'Chole Bhature',
    description: 'Spicy chickpea curry with fluffy fried bread.',
    price: 100,
    category: 'MEAL',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=800&auto=format&fit=crop',
    isPopular: true
  },
  {
    id: 'bim_5',
    restaurantId: 'r3',
    name: 'Masala Dosa',
    description: 'Crispy rice crepe filled with spiced potato.',
    price: 85,
    category: 'MEAL',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bim_6',
    restaurantId: 'r3',
    name: 'Idli Sambar',
    description: 'Steamed rice cakes served with lentil soup.',
    price: 60,
    category: 'MEAL',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bim_7',
    restaurantId: 'r3',
    name: 'Chicken Biryani',
    description: 'Aromatic rice dish cooked with marinated chicken.',
    price: 160,
    category: 'MEAL',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=800&auto=format&fit=crop',
    isPopular: true
  },
  {
    id: 'bim_8',
    restaurantId: 'r3',
    name: 'Fruit Juice',
    description: 'Freshly squeezed seasonal fruit juice.',
    price: 50,
    category: 'SNACK',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bim_9',
    restaurantId: 'r3',
    name: 'Club Sandwich',
    description: 'Double layer sandwich with veg and cheese filling.',
    price: 80,
    category: 'SNACK',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'bim_10',
    restaurantId: 'r3',
    name: 'Chocolate Croissant',
    description: 'Buttery pastry filled with dark chocolate.',
    price: 75,
    category: 'PASTRY',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop'
  }
];

export const INITIAL_USER: UserProfile = {
  name: 'Student User',
  rollNumber: 'PG/24/001',
  department: 'PGDM',
  phone: '+91 9876543210',
  favorites: ['ccd_1', 'bab_1'],
  profilePhoto: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=400&auto=format&fit=crop',
  idCardImage: ''
};