//HIJO
import { Component, ChangeDetectorRef, inject, input , output} from '@angular/core';

import { Category } from '../interfaces/category';
import { Product } from '../interfaces/product';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'product-form',
  styleUrl: './product-form.css',
  templateUrl: './product-form.html',
})


export class ProductForm {
  
//  input=recibir informacion del padre -required= es obligatorio - category=que recibe un array
  categories = input.required<Category[]>();
  #changeDetector = inject(ChangeDetectorRef);// Permite notificar a angular los cambios detectados
  
  added = output<Product>();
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

  this.added.emit({ ...this.newProduct });//emit= emite un evento y en this.newproduct envia una copia del producto

  /*this.newProduct.id = this.nextId++;
  this.products.push({ ...this.newProduct });*/
 
  this.newProduct = {  // limpia los valores del formulario

    category: '',
    title: '',
    description: '',
    price: 0,
    mainPhoto: ''
  };

  
  this.filename = '';// limpia el campo de imagen
}

}//
