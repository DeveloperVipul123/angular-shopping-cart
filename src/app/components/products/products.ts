import { Component } from '@angular/core';
import { Carts } from '../../services/cart';
import { PRODUCTS } from '../../data/products';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {

  constructor(private cartService: Carts, private router: Router){

  this.categories = [...new Set(this.products.map(p => p.category))];


  }
searchText: string = '';
sortOrder: string = '';
selectedCategory = '';

categories: string[] = [];


products = PRODUCTS;


goToDetails(id: number) {
  this.router.navigate(['/product', id]);
}

addToCart(product: any, event: MouseEvent) {
  event.stopPropagation();  
  this.cartService.addToCart(product);
  alert('Added to cart');
}



get filteredProducts() {
  let filtered = this.products.filter(p =>
    p.name.toLowerCase().includes(this.searchText.toLowerCase()) &&
    (this.selectedCategory === '' || p.category === this.selectedCategory)
  );

  if (this.sortOrder === 'low') {
    filtered = filtered.sort((a, b) => a.price - b.price);
  }

  if (this.sortOrder === 'high') {
    filtered = filtered.sort((a, b) => b.price - a.price);
  }

  return filtered;
}


}
