import { useState, useEffect } from 'react';
import { getBooks, createBook } from './api';
import { BookForm } from './components/BookForm';
import { BookList } from './components/BookList';
import type { Book } from './types';
import './App.css';

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    getBooks()
      .then(setBooks)
      .catch(() => {
        setLoadError('Не удалось загрузить список книг');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  async function addBook(title: string): Promise<void> {
    const newBook = await createBook(title);
    setBooks((previousBooks) => [...previousBooks, newBook]);
  }

  return (
    <main>
      <header className="page-header">
        <div className="library-icon">📖</div>

        <div>
          <p className="eyebrow">Моя библиотека</p>
          <h1>Мой список книг</h1>
          <p>Личная коллекция книг для чтения</p>
        </div>
      </header>

      <BookForm onAdd={addBook} />

      {loading ? (
        <section>
          <p>Загрузка книг...</p>
        </section>
      ) : loadError ? (
        <section>
          <p className="error">{loadError}</p>
        </section>
      ) : (
        <BookList books={books} />
      )}

      <footer>
        Книги, которые хочется прочитать ♡
      </footer>
    </main>
  );
}

export default App;