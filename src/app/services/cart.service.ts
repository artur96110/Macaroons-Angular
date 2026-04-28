import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  count: number = 0;
  total: number = 0;

  addProduct(price: number): void {
    this.count++;
    this.total += price;
  }
}
