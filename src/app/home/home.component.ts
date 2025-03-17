import {Component, inject} from '@angular/core';
import {NavbarComponent} from '../navbar/navbar.component';
import {RouterLink, RouterOutlet} from '@angular/router';
import {Observable} from 'rxjs';
import {CartItem} from '../../ds/cartItem';
import {CartService} from '../service/cart.service';
import {AsyncPipe} from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [
    NavbarComponent,
    RouterOutlet,
    AsyncPipe,
    RouterLink
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  cartService: CartService = inject(CartService);
  cartItem$: Observable<CartItem[]> = this.cartService.cartItem$;
}
