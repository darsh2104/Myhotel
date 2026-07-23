export type Category = 'VEG' | 'NON-VEG';

export type FoodSection = 
  | 'All' 
  | 'Starters & Soups' 
  | 'Fried Rice & Noodles' 
  | 'Biryani Specials' 
  | 'Curries & Breads' 
  | 'Desserts & Beverages';

export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  subCategory: string;
  foodSection: FoodSection;
  price: number;
  description: string;
  isPopular?: boolean;
  spiceLevel?: 'Mild' | 'Medium' | 'Spicy';
  calories?: number;
  image: string;
  choiceNumber: number;
  isAvailable?: boolean;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  notes?: string;
}

export type TableStatus = 'Free' | 'Occupied' | 'Reserved';

export interface TableInfo {
  id: string;
  number: string; // e.g. "Table 1"
  name: string;   // e.g. "Table 1 (4-Seater)"
  capacity: number;
  status: TableStatus;
  section: 'Main Hall' | 'AC Section' | 'Family Garden' | 'VIP Booth';
  customerName?: string;
  activeOrderId?: string;
  itemsCount?: number;
  totalAmount?: number;
  occupiedSince?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  customerName?: string;
  orderType: 'Dine-In' | 'Takeaway';
  tableNumber?: string;
  totalAmount: number;
  timestamp: string;
  status?: 'Preparing' | 'Served' | 'Completed' | 'Cancelled';
}

export type ViewMode = 'pos' | 'tables' | 'history' | 'admin';
export type UserRole = 'customer' | 'admin';
