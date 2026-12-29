import { useEffect, useState } from 'react';
import { Book } from './types';
import BookForm from './components/BookForm';
import BookList from './components/BookList';

export default function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const loadBooks = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/books');
      if (!response.ok) {
        throw new Error(`Ошибка загрузки: ${response.status}`);
      }
      const data: Book[] = await response.json();
      setBooks(data);
    } catch (err: any) {
      setError(err.message || 'Не удалось загрузить книги. Проверьте, запущен ли сервер.');
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const handleAdd = (newBook: Book) => {
    setBooks((prev) => [...prev, newBook]);
    setError('');
  };

  const handleError = (msg: string) => {
    setError(msg);
  };

  return (
    <div style={{ maxWidth: '700px', margin: '2rem auto', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Коллекция книг</h1>
      <p>In-memory коллекция. Данные сбрасываются при перезапуске NestJS.</p>

      {error && (
        <div style={{ background: '#fee', color: '#c00', padding: '0.8rem', borderRadius: '6px', marginBottom: '1rem' }}>
          {error}
          <button onClick={loadBooks} style={{ marginLeft: '1rem' }}>Повторить</button>
        </div>
      )}

      <BookForm onAdd={handleAdd} onError={handleError} />

      <div style={{ marginBottom: '1rem' }}>
        <input
          type="text"
          placeholder="Поиск по названию или автору..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '0.4rem', width: '100%', maxWidth: '400px' }}
        />
      </div>

      {loading ? (
        <div>Загрузка списка...</div>
      ) : (
        <BookList books={books} search={search} />
      )}
    </div>
  );
}
