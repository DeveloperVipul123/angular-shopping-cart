import { Component } from '@angular/core';
import { Product } from '../../models/product';
import { ActivatedRoute } from '@angular/router';
import { PRODUCTS } from '../../data/products';
import { Carts } from '../../services/cart';
import { Location } from '@angular/common';


@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {

  product!: Product;

constructor(private route: ActivatedRoute, private cart: Carts, private location: Location) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = PRODUCTS.find(p => p.id === id)!;
  }
goBack() {
  this.location.back();
}

 addToCart(event: MouseEvent) {
  event.stopPropagation();  
  this.cart.addToCart(this.product);
}



}
