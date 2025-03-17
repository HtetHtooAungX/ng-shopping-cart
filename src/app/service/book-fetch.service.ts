import { Injectable } from '@angular/core';
import {Book} from '../../ds/book.ds';

@Injectable({
  providedIn: 'root'
})
export class BookFetchService {
  private BACKEND_URL = 'http://localhost:8080/api/books';

  constructor() { }

  async loadAllBooks(): Promise<Book[]> {
    const response = await fetch(`${this.BACKEND_URL}`);
    const payload = await response.json();
    return payload;
  }
}
