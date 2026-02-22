import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgFor } from '@angular/common';
import { Card } from '../card/card';
@Component({
  selector: 'app-display',
  imports: [NgFor, Card],
  templateUrl: './display.html',
  styleUrl: './display.css',
})
export class Display {
  @Input() products: any[] = [];

  @Output() deleteProduct = new EventEmitter<number>();
  @Output() favoriteProduct = new EventEmitter<any>();
  @Output() updateProduct = new EventEmitter<number>();

  deleteProduc(index: number) {
    this.deleteProduct.emit(index);
  }
  favoriteProduc(product: any) {
    this.favoriteProduct.emit(product);
  }
  updateProduc(index:number){
    this.updateProduct.emit(index)
  }
}
