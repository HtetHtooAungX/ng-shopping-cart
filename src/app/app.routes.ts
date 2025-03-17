import { Routes } from '@angular/router';
import {BookListComponent} from './book/book-list/book-list.component';
import {BookDetailComponent} from './book/book-list/book-detail/book-detail.component';
import {CartViewComponent} from './book/cart-view/cart-view.component';

export const routes: Routes = [
  {
    path: '',
    component: BookListComponent
  },
  {
    path: 'books/:id',
    component: BookDetailComponent
  },
  {
    path: 'cart-view',
    component: CartViewComponent
  }
];
