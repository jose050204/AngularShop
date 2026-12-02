import { Component, inject, input } from '@angular/core';
import { Product } from '../../../models/product.model';
import { RouterLink } from '@angular/router';
import { Cart } from '../../../core/services/cart';

@Component({
  imports: [RouterLink],
  selector: 'app-product-card',
  styleUrl: './product-card.scss',
  templateUrl: './product-card.html',
})
export class ProductCard {
  private readonly cart = inject(Cart)

  readonly product = input.required<Product>();

  addToCart() {
    this.cart.add(this.product());
  }
}
