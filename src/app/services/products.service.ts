import { Injectable } from '@angular/core';

export interface ProductType {
  image: string;
  alt: string;
  name: string;
  amount: string;
  price: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  getProducts(): ProductType[] {
    return [
      {
        image: 'assets/images/malina.png',
        alt: 'Макарун с малиной',
        name: 'Макарун с малиной',
        amount: '1 шт.',
        price: 1.70
      },
      {
        image: 'assets/images/mango.png',
        alt: 'Макарун с манго',
        name: 'Макарун с манго',
        amount: '1 шт.',
        price: 1.70
      },
      {
        image: 'assets/images/vanila.png',
        alt: 'Макарун ванильный',
        name: 'Макарун ванильный',
        amount: '1 шт.',
        price: 1.70
      },
      {
        image: 'assets/images/fistashka.png',
        alt: 'Макарун с фисташками',
        name: 'Макарун с фисташками',
        amount: '1 шт.',
        price: 1.70
      }
    ];
  }
}
