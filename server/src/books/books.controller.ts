import {
    Controller,
    Get,
    Post,
    Body,
    BadRequestException,
} from '@nestjs/common';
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
        if (typeof body?.title !== 'string' || body.title.trim() === '') {
            throw new BadRequestException('Введите название книги');
        }

        return this.booksService.create(body.title.trim());
    }
}