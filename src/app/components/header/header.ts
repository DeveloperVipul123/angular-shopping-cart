import { Component } from '@angular/core';
import { Carts } from '../../services/cart';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

    constructor(public cartService: Carts) {}


}
