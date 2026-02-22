import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductForm } from './components/product_form/product_form';
import { Display } from './components/display/display';
import { NgIf } from '@angular/common';
import { Notification } from './components/notification/notification';


@Component({
  selector: 'app-root',
  imports: [ProductForm, Display, NgIf, Notification],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Day2');

  products: any[] = [];
  favourite: any = null;
  updatedProduct: any = null;
  updatedIndex: number = -1;

  // addProduct(product: any) {
  //   this.products.push(product);
  // }
  deleteProduct(index: number) {
    this.products.splice(index, 1);
  }
  favoriteProduct(product: any) {
    if (this.favourite === product) this.favourite = null;
    else this.favourite = product;
  }

  // get the product that will be updated
  updateProduct(index: number) {
    this.updatedProduct = { ...this.products[index] };
    this.updatedIndex = index;
  }

  // method for add and update
  //if exist updat and if not add to arr
  addOrUpdateProduct(product: any) {
    if (this.updatedIndex === -1) {
      // ADD
      this.products.push(product);
    } else {
      // UPDATE
      this.products[this.updatedIndex] = product;
      this.updatedIndex = -1;
    }

    this.updatedProduct = null;
  }
}

