import { Component } from '@angular/core';
import { ProductsService, ProductType } from './services/products.service';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  phone: string = '375293689868';
  userPhone: string = '';
  instagramLink: string = 'https://instagram.com/';
  showPresent: boolean = true;
  selectedProduct: string = '';

  products: ProductType[] = [];

  advantages = [
    {
      title: 'Лучшие продукты',
      description: 'Мы честно готовим макаруны только из натуральных и качественных продуктов. Мы не используем консерванты, ароматизаторы и красители.'
    },
    {
      title: 'Много вкусов',
      description: 'Наша задача – предоставить вам широкое разнообразие вкусов. Вы удивитесь, но у нас более 70 вкусов пироженок.'
    },
    {
      title: 'Бисквитное тесто',
      description: 'Все пирожные готовятся на бисквитном тесте с качественным сливочным маслом 82,5%. В составе нет маргарина и дрожжей!'
    },
    {
      title: 'Честный продукт',
      description: 'Вкус, качество и безопасность наших пирогов подтверждена декларацией о соответствии, которую мы получили 22.06.2016 г.'
    }
  ];

  constructor(
    private productsService: ProductsService,
    public cartService: CartService
  ) {
    this.products = this.productsService.getProducts();
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  productAdded(productName: string): void {
    this.selectedProduct = productName.toUpperCase();
    alert(`${productName} добавлен в корзину!`);
  }

  formatPhone(event: Event): void {
    const input = event.target as HTMLInputElement;
    let phone = input.value.replace(/\D/g, '');

    if (phone.length > 12) {
      phone = phone.slice(0, 12);
    }

    if (phone.length <= 3) {
      this.userPhone = phone;
    } else if (phone.length <= 5) {
      this.userPhone = `+${phone.slice(0, 3)} (${phone.slice(3)}`;
    } else if (phone.length <= 8) {
      this.userPhone = `+${phone.slice(0, 3)} (${phone.slice(3, 5)}) ${phone.slice(5)}`;
    } else if (phone.length <= 10) {
      this.userPhone = `+${phone.slice(0, 3)} (${phone.slice(3, 5)}) ${phone.slice(5, 8)}-${phone.slice(8)}`;
    } else {
      this.userPhone = `+${phone.slice(0, 3)} (${phone.slice(3, 5)}) ${phone.slice(5, 8)}-${phone.slice(8, 10)}-${phone.slice(10, 12)}`;
    }
  }
}
