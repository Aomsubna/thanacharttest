// services/postService.ts
import {SelectedProduct } from '@/app/page';
import api from '../lib/api';

export interface Product {
    productId: string;
    productNameTh: string;
    productNameEn: string;
    pricePerUnit: number;
    imageUrl: string;
    quantity: number;
}

export async function getProducts(): Promise<Product[]> {
  const res = await api.get<Product[]>('/Product/getProduct');
  return res.data;
}

export async function checkOut(selectedProduct: SelectedProduct[]): Promise<string> {
  const res = await api.post('/Product/checkOut', selectedProduct);
  return res.data;
}
