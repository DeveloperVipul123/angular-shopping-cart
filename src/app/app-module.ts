import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './components/header/header';
import { Products } from './components/products/products';
import { Cart } from './components/cart/cart';
import { Footer } from './components/footer/footer';
import { FormsModule } from '@angular/forms';
import { ProductDetails } from './components/product-details/product-details';
import { Checkout } from './components/checkout/checkout';
import { OrderSuccess } from './components/order-success/order-success';

@NgModule({
  declarations: [
    App,
    Header,
    Products,
    Cart,
    Footer,
    ProductDetails,
    Checkout,
    OrderSuccess
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule

  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),
  ],
  bootstrap: [App]
})
export class AppModule { }
