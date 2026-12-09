import { Component, ChangeDetectorRef, inject } from '@angular/core';

import { Product } from '../interfaces/product'; 
import { Category } from '../interfaces/category';

import { FormsModule } from '@angular/forms';//para detectar cambios

@Component({
  imports: [FormsModule],
  selector: 'products-page', //la parte logica para editar.
  styleUrl: './products-page.css', 
  templateUrl: './products-page.html',//lo que se ve
})




export class ProductsPage {
  


  // Permite notificar a angular los cambios
  #changeDetector = inject(ChangeDetectorRef);
  filename = '';
  nextId = 1;
 

    products: Product[] = [];

    //contenido prueba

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



  newProduct: Product = {

  category: '',
  title: '',
  description: '',
  price: 0,
  mainPhoto: ''

};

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



// Convertir la imagen seleccionada en Base64
changeImage(fileInput: HTMLInputElement): void {


  if (!fileInput.files || fileInput.files.length === 0) {
    this.newProduct.mainPhoto = '';
    return;
  }


  const reader: FileReader = new FileReader();

  reader.readAsDataURL(fileInput.files[0]);

  reader.addEventListener('loadend', () => {

    this.newProduct.mainPhoto = reader.result as string;

    this.#changeDetector.markForCheck();
  });
}

// Añadir un nuevo producto
addProduct(): void {

  this.newProduct.id = this.nextId++;

  this.products.push({ ...this.newProduct });

  // limpia los valores del formulario
  this.newProduct = {
    category: '',
    title: '',
    description: '',
    price: 0,
    mainPhoto: ''
  };

  // limpia el campo de imagen
  this.filename = '';
}


}//fin de la clase
