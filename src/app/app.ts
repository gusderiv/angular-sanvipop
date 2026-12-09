import { Component, 
 // signal 
} from '@angular/core';
//import { RouterOutlet } from '@angular/router';

import { ProductsPage } from './products-page/products-page';

@Component({

  imports: [ProductsPage],

  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  
}
