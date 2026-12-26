import { Injectable } from '@nestjs/common';
import type { Book } from './book.js';

@Injectable()
export class BooksService {
    private books: Book[] = [];
    private nextId: number = 1;

    findAll(): Book[] {
        return this.books;
    }

    create(title: string): Book {
        const book: Book = {
            id: this.nextId++,
            title,
        };

        this.books.push(book);
        return book;
    }
}