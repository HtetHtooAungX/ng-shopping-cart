import {Component, inject, Input} from '@angular/core';
import {Book} from '../../../../ds/book.ds';
import {RouterLink} from '@angular/router';
import {CartService} from '../../../service/cart.service';
import {CartItem} from '../../../../ds/cartItem';

@Component({
  selector: 'app-book-card',
  imports: [
    RouterLink
  ],
  templateUrl: './book-card.component.html',
  styleUrl: './book-card.component.scss'
})
export class BookCardComponent {
  cartService: CartService = inject(CartService);
  @Input()
  book!:Book;

  addToCart(book: Book) {
    this.cartService.addToCart(this.toCartItem(book));
  }

  toCartItem(book: Book):CartItem {
    const cartItem: CartItem = {
      id: book.id,
      title: book.title,
      imgUrl: book.imgUrl,
      price: book.price,
      quantity: 1
    };
    return cartItem;
  }
}
