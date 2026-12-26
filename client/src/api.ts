import type { Book } from './types';

const API_URL = '/api/books';

export async function getBooks(): Promise<Book[]> {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error('Не удалось загрузить список книг');
    }

    return response.json();
}

export async function createBook(title: string): Promise<Book> {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title }),
    });

    if (!response.ok) {
        throw new Error('Не удалось добавить книгу');
    }

    return response.json();
}