import { Book } from '../types';

interface BookListProps {
  books: Book[];
  search: string;
}

export default function BookList({ books, search }: BookListProps) {
  const filtered = books.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.author.toLowerCase().includes(search.toLowerCase())
  );

  if (books.length === 0) {
    return <div style={{ padding: '1rem', color: '#666' }}>Список пуст. Добавьте первую книгу.</div>;
  }

  if (filtered.length === 0) {
    return <div style={{ padding: '1rem', color: '#666' }}>Ничего не найдено по запросу «{search}».</div>;
  }

  return (
    <div>
      <p>Найдено: {filtered.length} из {books.length}</p>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filtered.map((book) => (
          <li key={book.id} style={{ padding: '0.5rem', borderBottom: '1px solid #eee' }}>
            <strong>{book.title}</strong> — {book.author}
          </li>
        ))}
      </ul>
    </div>
  );
}
