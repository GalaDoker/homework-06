import { useState } from 'react';
import { BookForm } from './components/BookForm';
import { BookList } from './components/BookList';
import type { Book } from './types';
import './App.css';

function App() {
  const [books, setBooks] = useState<Book[]>([]);

  function addBook(title: string) {
    const newBook: Book = {
      id: books.length + 1,
      title: title,
    };

    setBooks([...books, newBook]);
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
      <BookList books={books} />
      <footer>
        Книги, которые хочется прочитать ♡
      </footer>
    </main>
  );
}

export default App;