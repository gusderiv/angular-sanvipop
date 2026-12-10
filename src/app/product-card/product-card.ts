import { Component, input, output } from '@angular/core';
import { Product } from '../interfaces/product';

@Component({
  imports: [],
  selector: 'product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {

product = input.required<Product>();

delete = output<Product>();

deleteProduct(): void{
  this.delete.emit(this.product());
}


}//
