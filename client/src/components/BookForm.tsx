import { useState } from 'react';
import type { FormEvent } from 'react';

interface BookFormProps {
    onAdd: (title: string) => void;
}

export const BookForm: React.FC<BookFormProps> = ({ onAdd }) => {
    const [title, setTitle] = useState<string>('');

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (title.trim() === '') {
            return;
        }

        onAdd(title.trim());
        setTitle('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Добавить книгу</h2>

            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Название книги"
            />

            <button type="submit">Добавить</button>
        </form>
    );
};