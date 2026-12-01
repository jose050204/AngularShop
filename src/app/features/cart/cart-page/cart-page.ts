import { Component } from '@angular/core';
import { BackLink } from '../../../shared/components/back-link/back-link';
import { CartSummary } from '../cart-summary/cart-summary';

@Component({
  imports: [BackLink, CartSummary],
  selector: 'app-cart-page',
  styleUrl: './cart-page.scss',
  templateUrl: './cart-page.html',
})
export class CartPage {}
