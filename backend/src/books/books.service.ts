import { Injectable, BadRequestException } from '@nestjs/common';
import { Book } from './book.interface';

@Injectable()
export class BooksService {
  private books: Book[] = [];
  private nextId = 1;

  findAll(): Book[] {
    return this.books;
  }

  create(title: string, author: string = ''): Book {
    const trimmedTitle = title?.trim();
    if (!trimmedTitle) {
      throw new BadRequestException('Title cannot be empty or whitespace');
    }
    const book: Book = {
      id: this.nextId++,
      title: trimmedTitle,
      author: author?.trim() || 'Unknown',
    };
    this.books.push(book);
    return book;
  }
}
