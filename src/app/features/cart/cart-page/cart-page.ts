import { Component, computed, inject } from '@angular/core';
import { BackLink } from '../../../shared/components/back-link/back-link';
import { CartSummary } from '../cart-summary/cart-summary';
import { CartItem } from '../cart-item/cart-item';
import { Products } from '../../../core/services/products';
import { Product } from '../../../models/product.model';

@Component({
  imports: [BackLink, CartSummary, CartItem],
  selector: 'app-cart-page',
  styleUrl: './cart-page.scss',
  templateUrl: './cart-page.html',
})
export class CartPage {
  private readonly productsService = inject(Products)

  //Provisional
  readonly cartProducts = computed<Product[]>(() => {
    return this.productsService.products().filter(product => [1,3,4,6].includes(product.id))
  })
}
