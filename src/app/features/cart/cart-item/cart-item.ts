import { Component, input, output } from '@angular/core';
import { Product } from '../../../models/product.model';

@Component({
  imports: [],
  selector: 'app-cart-item',
  styleUrl: './cart-item.scss',
  templateUrl: './cart-item.html',
})
export class CartItem {
  readonly product = input.required<Product>();
  readonly quantity = input(1);
  readonly remove = output<void>();
}
