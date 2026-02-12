import { Component } from '@angular/core';
import { Carts } from '../../services/cart';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {

  constructor(public cartService: Carts) {}

  get cartItems() {
    return this.cartService.getItems();
  }

  get total() {
    return this.cartItems.reduce(
      (sum, item) => sum + item.price * (item.quantity ?? 0),
      0
    );
  }

  remove(index: number) {
    this.cartService.removeItem(index);
  }

  clear() {
    this.cartService.clearCart();
  }

}
