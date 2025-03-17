import {Component, inject, OnInit, signal} from '@angular/core';
import {BookService} from '../../service/book.service';
import {AsyncPipe, JsonPipe} from '@angular/common';
import {Observable} from 'rxjs';
import {Book} from '../../../ds/book.ds';
import {BookCardComponent} from './book-card/book-card.component';
import {BookFetchService} from '../../service/book-fetch.service';

@Component({
  selector: 'app-book-list',
  imports: [
    AsyncPipe,
    BookCardComponent
  ],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.scss'
})
export class BookListComponent implements OnInit {
  // bookService: BookService = inject(BookService);
  //
  // books$: Observable<Book[]> = this.bookService.books$;

  bookFetchService: BookFetchService = inject(BookFetchService);

  bookSignal = signal<Book[]>([]);

  ngOnInit() {
    this.bookFetchService.loadAllBooks()
      .then(books => this.bookSignal.set(books))
      .catch(error => console.log(error));
  }
}
