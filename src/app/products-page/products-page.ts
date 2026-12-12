//PADRE - gestionar el listado buscar filtrar los productos
import { Component, signal} from '@angular/core';

import { Product } from '../interfaces/product'; 
import { Category } from '../interfaces/category';

import { FormsModule } from '@angular/forms';//para detectar cambios

//hijos y se anexan al componente
import { ProductForm } from '../product-form/product-form';
import { ProductCard } from '../product-card/product-card';

@Component({
  imports: [FormsModule, ProductForm, ProductCard],  //componente
  selector: 'products-page', //la parte logica para editar.
  styleUrl: './products-page.css', 
  templateUrl: './products-page.html',//lo que se ve
})




export class ProductsPage {
  nextId = 1;
  
  products: Product[] = [];

  search = signal('');//señal del texto de busqueda

  category = signal('0');
/*products: Product[] = [
  {
    id: 1,
    title: 'monitor samsung',
    description: 'monitor 24 pulg',
    price: 150,
    category: 'electronic',
    mainPhoto: ''
  }
];*/


categories: Category[] = [
  { id: 1, name: 'electronica' },
  { id: 2, name: 'vehiculos y motor' },
  { id: 3, name: 'deportes y aficiones' },
  { id: 4, name: 'Otros' }
];





//zona de funciones


deleteProduct(product: Product): void {

  this.products = this.products.filter(prod => prod !== product);

}


agregarProducto(producto: Product): void{
producto.id = this.nextId++;
this.products.push(producto);
}





}//fin de la clase
