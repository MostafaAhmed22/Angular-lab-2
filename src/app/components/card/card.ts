import { Component, EventEmitter, Input, input, output, Output } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  @Input() product: any;
  @Input() index!: number;

  @Output() deleteProduct = new EventEmitter<number>();
  @Output() favoriteProduct = new EventEmitter<any>();
  @Output() updateProduct = new EventEmitter<number>();

  delete() {
    this.deleteProduct.emit(this.index);
  }
  favourite() {
    this.favoriteProduct.emit(this.product);
  }
  update() {
    this.updateProduct.emit(this.index);
  }
}
