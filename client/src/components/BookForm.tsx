import { useState } from 'react';
import type { FormEvent } from 'react';

interface BookFormProps {
    onAdd: (title: string) => Promise<void>;
}

export const BookForm: React.FC<BookFormProps> = ({ onAdd }) => {
    const [title, setTitle] = useState<string>('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');

        if (title.trim() === '') {
            setError('Введите название книги.');
            return;
        }

        setSubmitting(true);

        try {
            await onAdd(title.trim());
            setTitle('');
        } catch {
            setError('Не удалось добавить книгу. Попробуйте еще раз.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Добавить книгу</h2>
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Название книги"
                disabled={submitting}
            />
            <button type="submit" disabled={submitting}>
                {submitting ? 'Добавление...' : 'Добавить'}
            </button>
            {error && <p className="error">{error}</p>}
        </form>
    );
};