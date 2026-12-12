//HIJO -producto individual
import { Component, input, output } from '@angular/core';
import { Product } from '../interfaces/product';
import { IntlCurrencyPipe } from '../pipes/intl-currency-pipe';

@Component({
  imports: [IntlCurrencyPipe],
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
