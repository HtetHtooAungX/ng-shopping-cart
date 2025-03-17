import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable, of} from 'rxjs';
import {CartItem} from '../../ds/cartItem';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  cartItem$ = this.cartSubject.asObservable();
  private cartItemArray:CartItem[] = []

  constructor() { }

  public addToCart(item: CartItem):Observable<void> {
    if (!this.DuplicateDetect(item)) {
      this.cartItemArray.push(item);
      this.cartSubject.next(this.cartItemArray);
    }
    return of();
  }

  private DuplicateDetect(item:CartItem):boolean {
    return this.cartItemArray.some((i:CartItem) => i.id === item.id);
  }
}
