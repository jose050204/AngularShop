import { Component, computed, inject, input } from '@angular/core';
import { Products } from '../../../core/services/products';
import { Product } from '../../../models/product.model';
import { Cart } from '../../../core/services/cart';
import { BackLink } from '../../../shared/components/back-link/back-link';

@Component({
  imports: [BackLink],
  selector: 'app-product-detail',
  styleUrl: './product-detail.scss',
  templateUrl: './product-detail.html',
})
export class ProductDetail {
  private readonly productsService = inject(Products);
  private readonly cart = inject(Cart);

  readonly id = input.required<string>();

  readonly product = computed(() => this.productsService.getById(Number(this.id())))

  addToCart(product: Product) {
    this.cart.add(product);
  }
}
