import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Product } from '../models/product';
import { isPlatformBrowser } from '@angular/common';


@Injectable({
  providedIn: 'root',
})
export class Carts {
  
    cartItems: Product[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      const data = localStorage.getItem('cart');
      this.cartItems = data ? JSON.parse(data) : [];
    }
  }

  private save() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('cart', JSON.stringify(this.cartItems));
    }
  }

  getItems() {
    return [...this.cartItems]; // important for UI refresh
  }

  getCount() {
    return this.cartItems.reduce(
      (count, item) => count + (item.quantity ?? 0),
      0
    );
  }

  addToCart(product: Product) {
    const existing = this.cartItems.find(p => p.id === product.id);

    if (existing) {
      existing.quantity = (existing.quantity ?? 0) + 1;
    } else {
      this.cartItems.push({ ...product, quantity: 1 });
    }

    this.save();
  }

  increaseQuantity(item: Product) {
    item.quantity = (item.quantity ?? 0) + 1;
    this.save();
  }

  decreaseQuantity(item: Product) {
    if ((item.quantity ?? 1) > 1) {
      item.quantity!--;
    } else {
      this.cartItems = this.cartItems.filter(p => p.id !== item.id);
    }
    this.save();
  }

  removeItem(index: number) {
    this.cartItems.splice(index, 1);
    this.save();
  }

  clearCart() {
    this.cartItems = [];
    this.save();
  }
  
}
