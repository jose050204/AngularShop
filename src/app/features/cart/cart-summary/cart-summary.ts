import { Component, inject } from '@angular/core';
import { Cart } from '../../../core/services/cart';

@Component({
  imports: [],
  selector: 'app-cart-summary',
  styleUrl: './cart-summary.scss',
  templateUrl: './cart-summary.html',
})
export class CartSummary {
  protected readonly cart = inject(Cart)
}
