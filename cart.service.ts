import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartKey = 'cart';
  private itemsSubject = new BehaviorSubject<CartItem[]>(this.loadCart());
  items$ = this.itemsSubject.asObservable();

  private loadCart(): CartItem[] {
    const json = localStorage.getItem(this.cartKey);
    return json ? JSON.parse(json) : [];
  }

  private saveCart(items: CartItem[]) {
    localStorage.setItem(this.cartKey, JSON.stringify(items));
    this.itemsSubject.next(items);
  }

  addToCart(product: Product, quantity = 1) {
    const items = this.loadCart();
    const existing = items.find(i => i.product.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push({ product, quantity });
    }
    this.saveCart(items);
  }

  updateQuantity(productId: number, qty: number) {
    const items = this.loadCart();
    const it = items.find(i => i.product.id === productId);
    if (it) it.quantity = qty;
    this.saveCart(items);
  }

  remove(productId: number) {
    const items = this.loadCart().filter(i => i.product.id !== productId);
    this.saveCart(items);
  }

  clear() {
    this.saveCart([]);
  }

  getItems(): CartItem[] {
    return this.loadCart();
  }
}
