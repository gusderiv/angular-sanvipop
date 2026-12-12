//HIJO - crea productos
import { Component, input , output, signal} from '@angular/core';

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


  imagePreview = signal('');

  
//  input=recibir informacion del padre -required= es obligatorio - category=que recibe un array
  categories = input.required<Category[]>();
  
  added = output<Product>();
  filename = '';

  newProduct: Product = {

  category: '',
  title: '',
  description: '',
  price: 0,
  mainPhoto: '',

};


//funciones 

// Convertir la imagen seleccionada en Base64
changeImage(fileInput: HTMLInputElement): void {

  if (!fileInput.files || fileInput.files.length === 0) {
    this.imagePreview.set('');
    return;
  }


  const reader: FileReader = new FileReader();

  reader.readAsDataURL(fileInput.files[0]);

  reader.addEventListener('loadend', () => {

  this.imagePreview.set(reader.result as string); //aqui lo almacena la imagen en al señal
  });
}

// Añadir un nuevo producto
addProduct(): void {

  this.newProduct.mainPhoto = this.imagePreview();

  this.added.emit({ ...this.newProduct });//emit= emite un evento y en this.newproduct envia una copia del producto

 
  this.newProduct = {  // limpia los valores del formulario

    category: '',
    title: '',
    description: '',
    price: 0,
    mainPhoto: ''
  };

  this.filename = '';
  this.imagePreview.set('');//limpia la señal
}

}//
