import { Component } from '@angular/core';
import { Carts } from '../../services/cart';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {

  constructor(public cartService: Carts, private router: Router) {}

  get cartItems() {
    return this.cartService.getItems();   
  }

  get total() {
    return this.cartItems.reduce(
      (sum, item) => sum + item.price * (item.quantity ?? 0),
      0
    );
  }


    placeOrder() {
    this.cartService.clearCart();
    this.router.navigate(['/success']);
  }

}
