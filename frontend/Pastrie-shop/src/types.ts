// These mirror the Prisma models exactly - no fields that don't exist in the
// database (no category, sku, image, stock, tax, or payment fields).

export interface Cake {
  id: number;
  name: string;
  price: string;
  description: string | null;
  image: string;
}

export type OrderStatus = 'pending' | 'confirmed' | 'ready' | 'delivered';

export const ORDER_STATUSES: OrderStatus[] = [
  'pending',
  'confirmed',
  'ready',
  'delivered',
];

export interface OrderItemInput {
  cake_id: number;
  quantity: number;
}

export interface OrderItem {
  id: number;
  order_id: number;
  cake_id: number;
  quantity: number;
  price_at_order: number;
  cakes?: Cake;
}

export interface Order {
  id: number;
  customer_name: string;
  customer_number: string;
  status: OrderStatus | null;
  notes: string | null;
  pickup_date: string;
  created_at: string;
  order_items?: OrderItem[];
}

export interface CartLine {
  cake: Cake;
  quantity: number;
}
