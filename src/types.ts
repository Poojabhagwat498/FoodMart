export interface Product {
  id: string;
  name: string;
  category: 'Fruits' | 'Vegetables' | 'Dairy' | 'Bakery' | 'Meat' | 'Snacks' | 'Organic';
  price: number;
  unit: string;
  approxWeight?: string;
  image: string;
  images?: string[];
  rating: number;
  reviewsCount: number;
  description: string;
  nutrition: {
    servingSize: string;
    calories: string;
    totalFat: string;
    saturatedFat: string;
    monounsaturatedFat: string;
    cholesterol: string;
    sodium: string;
    totalCarbs: string;
    fiber: string;
  };
  ingredients: string;
  badge?: 'New' | 'Best Seller' | 'Organic' | 'Freshly Baked';
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  customerName: string;
  avatarText: string;
  paymentMethod: 'UPI' | 'Card';
  amount: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  items?: { id: string; name: string; price: number; quantity: number; unit: string; image?: string }[];
  shippingAddress?: string;
  phone?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  membership: 'Plus' | 'Regular';
  totalSpent: number;
  joinDate: string;
  avatarText: string;
}

export interface Coupon {
  code: string;
  discountText: string;
  terms: string;
  uses: number;
  status: 'Active' | 'Expired';
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  memberSince: string;
  points: number;
}
