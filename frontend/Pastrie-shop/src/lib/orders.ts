import { api } from './api';
import type { Order, OrderItemInput, OrderStatus } from '../types';

export interface CreateOrderInput {
  customer_name: string;
  customer_number: string;
  pickup_date: string;
  notes?: string;
  items: OrderItemInput[];
}

export interface CreateOrderResult {
  order: Order;
  items: Array<{ id: number; cake_id: number; quantity: number; price_at_order: number }>;
}

export const ordersApi = {
  list: () => api.get<Order[]>('/orders'),
  get: (id: number) => api.get<{ order: Order }>(`/orders/${id}`),
  create: (data: CreateOrderInput) => api.post<CreateOrderResult>('/orders', data),
  updateStatus: (id: number, status: OrderStatus) =>
    api.patch<Order>(`/orders/${id}/status`, { status }),
  remove: (id: number) => api.delete<{ message: string }>(`/orders/${id}`),
};
