import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ProductType } from '../../services/products.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent {
  @Input() product!: ProductType;
  @Output() addToCart: EventEmitter<string> = new EventEmitter<string>();

  constructor(public cartService: CartService) {}

  addProduct(): void {
    this.cartService.addProduct(this.product.price);
    this.addToCart.emit(this.product.name);
  }
}
