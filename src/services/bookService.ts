import { getDatabase } from '../database/database'; // Importa la función para obtener la base de datos
import { Book, NewBook } from '../types/book'; // Asegúrate de tener estos tipos definidos en `book.ts`

export const bookService = {
  // CREAR
  async create(book: NewBook): Promise<number> {
    const db = await getDatabase();
    const result = await db.runAsync(
      `INSERT INTO books (title, author, year, genre) VALUES (?, ?, ?, ?)`,
      [book.title, book.author, book.year, book.genre]
    );
    return result.lastInsertRowId; // Retorna el id del último libro insertado
  },

  // LEER (TODOS)
  async getAll(): Promise<Book[]> {
    const db = await getDatabase();
    const books = await db.getAllAsync<Book>('SELECT * FROM books ORDER BY title ASC');
    return books;
  },

  // LEER (POR ID)
  async getById(id: number): Promise<Book | null> {
    const db = await getDatabase();
    const book = await db.getFirstAsync<Book>('SELECT * FROM books WHERE id = ?', [id]);
    return book ?? null; // Si no se encuentra el libro, retorna null
  },

  // ACTUALIZAR
  async update(id: number, book: NewBook): Promise<void> {
    const db = await getDatabase();
    await db.runAsync(
      `UPDATE books SET title = ?, author = ?, year = ?, genre = ? WHERE id = ?`,
      [book.title, book.author, book.year, book.genre, id]
    );
  },

  // ELIMINAR
  async delete(id: number): Promise<void> {
    const db = await getDatabase();
    await db.runAsync('DELETE FROM books WHERE id = ?', [id]);
  },
};