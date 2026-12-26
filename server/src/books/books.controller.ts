import { Controller, Get, Post, Body } from '@nestjs/common';
import { BooksService } from './books.service.js';
import type { Book } from './book.js';

@Controller('books')
export class BooksController {
    constructor(private readonly booksService: BooksService) { }

    @Get()
    findAll(): Book[] {
        return this.booksService.findAll();
    }

    @Post()
    create(@Body() body: { title: string }): Book {
        return this.booksService.create(body.title);
    }
}