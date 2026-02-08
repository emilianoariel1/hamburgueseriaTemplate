export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  category: 'hamburguesa' | 'bebida' | 'extra';
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderDetails {
  items: CartItem[];
  total: number;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  deliveryNotes?: string;
}
