import { Controller, Get, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { BooksService } from './books.service';
import { Book } from './book.interface';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() body: { title?: string; author?: string }): Book {
    return this.booksService.create(body.title || '', body.author);
  }
}
