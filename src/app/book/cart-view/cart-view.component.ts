import {Component, inject} from '@angular/core';
import {CartService} from '../../service/cart.service';
import {CartItem} from '../../../ds/cartItem';
import {Observable} from 'rxjs';
import {AsyncPipe} from '@angular/common';

@Component({
  selector: 'app-cart-view',
  imports: [
    AsyncPipe
  ],
  templateUrl: './cart-view.component.html',
  styleUrl: './cart-view.component.scss'
})
export class CartViewComponent {
  cartService: CartService = inject(CartService);
  cartItem$: Observable<CartItem[]> = this.cartService.cartItem$;
}
