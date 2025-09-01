"use server";
import { readJson, writeJson } from "@/lib/db";
import { bookSchema, BookFormInput } from "@/lib/bookSchema";
import { v4 as uuidv4 } from "uuid";

const BOOKS_FILE = "books.json";

export async function getBooks() {
  return await readJson<BookFormInput[]>(BOOKS_FILE);
}

export async function getBook(id: string) {
  const books = await getBooks();
  return books.find((b) => b.id === id);
}

export async function createBook(data: BookFormInput) {
  const result = bookSchema.safeParse(data);
  if (!result.success) throw result.error;
  const books = await getBooks();
  const newBook = { ...result.data, id: uuidv4(), comments: [] };
  books.push(newBook);
  await writeJson(BOOKS_FILE, books);
  return newBook;
}

export async function updateBook(id: string, data: BookFormInput) {
  const result = bookSchema.safeParse(data);
  if (!result.success) throw result.error;
  const books = await getBooks();
  const idx = books.findIndex((b) => b.id === id);
  if (idx === -1) throw new Error("Book not found");
  books[idx] = { ...books[idx], ...result.data, id };
  await writeJson(BOOKS_FILE, books);
  return books[idx];
}

export async function deleteBook(id: string) {
  let books = await getBooks();
  books = books.filter((b) => b.id !== id);
  await writeJson(BOOKS_FILE, books);
  return true;
}

export async function addComment(id: string, comment: string) {
  const books = await getBooks();
  const idx = books.findIndex((b) => b.id === id);
  if (idx === -1) throw new Error("Book not found");
  books[idx].comments = [...(books[idx].comments || []), comment];
  await writeJson(BOOKS_FILE, books);
  return books[idx];
}