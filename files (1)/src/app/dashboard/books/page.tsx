"use client";
import { useEffect, useState } from "react";
import { getBooks, deleteBook } from "./actions";
import { BookFormDialog } from "./BookFormDialog";
import { BookCard } from "./BookCard";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { BookFormInput } from "@/lib/bookSchema";

export default function BooksPage() {
  const [books, setBooks] = useState<(BookFormInput & { id: string })[]>([]);
  const [open, setOpen] = useState(false);
  const [editBook, setEditBook] = useState<BookFormInput & { id: string } | null>(null);
  const [search, setSearch] = useState("");

  async function loadBooks() {
    const books = await getBooks();
    setBooks(books);
  }
  useEffect(() => { loadBooks(); }, []);

  const filtered = books.filter(
    b =>
      b.title.includes(search) ||
      b.author.includes(search) ||
      b.year.includes(search)
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Books</h1>
        <Button onClick={() => { setOpen(true); setEditBook(null); }}>
          <Plus /> Add Book
        </Button>
      </div>
      <input
        className="border rounded px-3 py-2 mb-4 w-full"
        placeholder="Search by title, author, or year"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filtered.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onEdit={() => { setEditBook(book); setOpen(true); }}
            onDelete={async () => { await deleteBook(book.id); loadBooks(); }}
            onView={() => window.open(book.filePath, "_blank")}
            onComment={() => alert("Implement comment dialog")}
          />
        ))}
      </div>
      <BookFormDialog
        open={open}
        onClose={() => { setOpen(false); loadBooks(); setEditBook(null); }}
        defaultValues={editBook || undefined}
        mode={editBook ? "edit" : "create"}
      />
    </div>
  );
}