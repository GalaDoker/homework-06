import { useState } from 'react';
import type { Book } from '../types';

interface BookListProps {
    books: Book[];
}

export function BookList({ books }: BookListProps) {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredBooks = books.filter((book) =>
        book.title.toLowerCase().includes(searchQuery.trim().toLowerCase())
    );

    return (
        <section>
            <h2>Список книг</h2>

            <p className="book-counter">
                Всего книг: {books.length}
            </p>

            <input
                type="text"
                placeholder="Поиск книги"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ marginBottom: '16px' }}
            />

            {books.length === 0 ? (
                <p>Список книг пока пуст.</p>
            ) : filteredBooks.length === 0 ? (
                <p>Книги не найдены</p>
            ) : (
                <ul>
                    {filteredBooks.map((book) => (
                        <li key={book.id}>{book.title}</li>
                    ))}
                </ul>
            )}
        </section>
    );
}