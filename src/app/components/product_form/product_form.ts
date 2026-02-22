import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-product-form',
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './product_form.html',
  styleUrl: './product_form.css',
})
export class ProductForm {
  form = new FormGroup({
    name:new FormControl('',[
      Validators.required,
      Validators.maxLength(10),
      Validators.minLength(2)
    ]),
    price:new FormControl('',[
      Validators.required
    ])
  });
  name = '';
  price = 0;

  @Output() productAdded = new EventEmitter<any>();
  @Input() productData: any;
  addProduct() {
    console.log(this.form)
    if (this.name && this.price > 0) {
      this.productAdded.emit({
        name: this.name,
        price: this.price,
      });

      this.name = '';
      this.price = 0;
    }
  }
  ngOnChanges() {
    if (this.productData) {
      this.name = this.productData.name;
      this.price = this.productData.price;
    }
  }
}
