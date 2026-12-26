import type { Book } from '../types';

interface BookListProps {
    books: Book[];
}

export function BookList({ books }: BookListProps) {
    return (
        <section>
            <h2>Список книг</h2>

            {books.length === 0 ? (
                <p>Список книг пока пуст.</p>
            ) : (
                <ul>
                    {books.map((book) => (
                        <li key={book.id}>{book.title}</li>
                    ))}
                </ul>
            )}
        </section>
    );
}