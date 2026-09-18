import { api } from './api';
import type { Cake } from '../types';

export interface CakeInput {
  name: string;
  price: number;
  description?: string;
  image?: File | null;
}

function toFormData(data: CakeInput): FormData {
  const formData = new FormData();
  formData.append('name', data.name);
  formData.append('price', String(data.price));
  formData.append('description', data.description ?? '');
  if (data.image) {
    formData.append('image', data.image);
  }
  return formData;
}

export const cakesApi = {
  list: () => api.get<Cake[]>('/cakes'),
  get: (id: number) => api.get<Cake>(`/cakes/${id}`),
  create: (data: CakeInput) => api.post<Cake>('/cakes', toFormData(data)),
  update: (id: number, data: CakeInput) => api.put<Cake>(`/cakes/${id}`, toFormData(data)),
  remove: (id: number) => api.delete<{ message: string }>(`/cakes/${id}`),
};