import {Component, inject, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {BookService} from '../../../service/book.service';
import {Book} from '../../../../ds/book.ds';
import {Observable} from 'rxjs';
import {AsyncPipe} from '@angular/common';

@Component({
  selector: 'app-book-detail',
  imports: [],
  templateUrl: './book-detail.component.html',
  styleUrl: './book-detail.component.scss'
})
export class BookDetailComponent implements OnInit{

  bookId!:number;

  book!:Book;
  bookService: BookService= inject(BookService);

  // book:Observable<Book> = this.bookService.getBookById(this.bookId);

  constructor(private route:ActivatedRoute,
  ) {
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.bookId = parseInt(params.get('id') as string);
    });

    this.bookService.getBookById(this.bookId)
      .subscribe({
        next: data => this.book = data,
        error: error => console.log(error),
        complete: () => console.log('success')
      })
  }


}
