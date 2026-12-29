import { useState } from 'react';
import { Book } from '../types';

interface BookFormProps {
  onAdd: (book: Book) => void;
  onError: (msg: string) => void;
}

export default function BookForm({ onAdd, onError }: BookFormProps) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setFormError('Название не может быть пустым или состоять только из пробелов');
      onError('Название не может быть пустым или состоять только из пробелов');
      return;
    }
    setFormError('');
    setSubmitting(true);
    try {
      const response = await fetch('/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: trimmed, author: author.trim() }),
      });
      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || `Ошибка ${response.status}`);
      }
      const newBook: Book = await response.json();
      onAdd(newBook);
      setTitle('');
      setAuthor('');
    } catch (err: any) {
      const msg = err.message || 'Не удалось добавить книгу. Сервер недоступен?';
      setFormError(msg);
      onError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '1.5rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>Добавить книгу</h3>
      <div style={{ marginBottom: '0.5rem' }}>
        <label>
          Название*: <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Введите название"
            disabled={submitting}
            style={{ marginLeft: '0.5rem', padding: '0.3rem', width: '250px' }}
          />
        </label>
      </div>
      <div style={{ marginBottom: '0.5rem' }}>
        <label>
          Автор: <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Необязательно"
            disabled={submitting}
            style={{ marginLeft: '0.5rem', padding: '0.3rem', width: '250px' }}
          />
        </label>
      </div>
      {formError && <div style={{ color: 'red', marginBottom: '0.5rem' }}>{formError}</div>}
      <button type="submit" disabled={submitting}>
        {submitting ? 'Добавление...' : 'Добавить'}
      </button>
    </form>
  );
}
