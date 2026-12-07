import { Component, computed, inject } from '@angular/core';
import { BackLink } from '../../../shared/components/back-link/back-link';
import { CartSummary } from '../cart-summary/cart-summary';
import { CartItem } from '../cart-item/cart-item';
import { Products } from '../../../core/services/products';
import { Product } from '../../../models/product.model';
import { Cart } from '../../../core/services/cart';

@Component({
  imports: [BackLink, CartSummary, CartItem],
  selector: 'app-cart-page',
  styleUrl: './cart-page.scss',
  templateUrl: './cart-page.html',
})
export class CartPage {
  protected readonly cart = inject(Cart)

  removeProduct(productId: number) {
    this.cart.remove(productId)
  }
}
