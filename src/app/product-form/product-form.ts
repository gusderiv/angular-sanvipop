import { Component } from '@angular/core';

import { Category } from '../interfaces/Category';
import { Product } from '../interfaces/Product';
import { FormsModule } from '@angular/form';

@Component({
  imports: [FormsModule],
  selector: 'product-form',
  styleUrl: './product-form.css',
  templateUrl: './product-form.html',
})


export class ProductForm {

// Permite notificar a angular los cambios detectados
  #changeDetector = inject(ChangeDetectorRef);
  filename = '';


   newProduct: Product = {

  category: '',
  title: '',
  description: '',
  price: 0,
  mainPhoto: ''

};


//funciones 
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

}//
