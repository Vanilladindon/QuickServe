export enum OrderStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  PREPARING = 'PREPARING',
  READY = 'READY',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  location: string;
  rating: number;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  category: 'COFFEE' | 'PASTRY' | 'SNACK' | 'MEAL';
  image: string;
  isPopular?: boolean;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  restaurantId: string;
  customerName: string;
  items: CartItem[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: number;
  scheduledFor: number; // Timestamp for pickup
  isPreOrder: boolean;
}

export type Department = 'PGDM' | 'PGDM-IB' | 'PGDM-RM' | 'PGDM-IBM' | '';

export interface UserProfile {
  name: string;
  rollNumber: string;
  department: Department;
  phone: string;
  profilePhoto: string;
  idCardImage: string;
  favorites: string[]; // IDs of favorite items
}