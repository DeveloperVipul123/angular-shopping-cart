import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Products } from './components/products/products';
import { Cart } from './components/cart/cart';
import { ProductDetails } from './components/product-details/product-details';
import { Checkout } from './components/checkout/checkout';
import { OrderSuccess } from './components/order-success/order-success';


const routes: Routes = [

   { path: '', component: Products },
  { path: 'cart', component: Cart },
    { path: 'product/:id', component: ProductDetails },
    { path: 'checkout', component: Checkout },
    { path: 'success', component: OrderSuccess}



  

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
