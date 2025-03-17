import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {BehaviorSubject, map, Observable, of} from 'rxjs';
import {Book} from '../../ds/book.ds';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  http:HttpClient = inject(HttpClient);
  private bookSubject = new BehaviorSubject<Book[]>([]);
  books$: Observable<Book[]> = this.bookSubject.asObservable();

  constructor() {
    this.getALlBooks().subscribe();
  }

  private BOOK_BACKEND_API = 'http://localhost:8080/api/books';

  private getALlBooks(): Observable<void> {
    return this.http.get<Book[]>(this.BOOK_BACKEND_API)
      .pipe(
        map(book => this.bookSubject.next(book))
      );
  }

  public getBookById(id:number):Observable<Book> {
    return this.books$
      .pipe(
        map(book => book.find(book => book.id === id))
      ) as Observable<Book>;
  }
}
