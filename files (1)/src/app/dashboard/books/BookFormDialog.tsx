"use client";
import { useState } from "react";
import { bookSchema, BookFormInput } from "@/lib/bookSchema";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { createBook, updateBook } from "./actions";

const categories = ["ግጥም", "ወግ", "ድራማ", "መነባንብ", "መጣጥፍ", "ሌሎች መፅሐፍት"];

type Props = {
  open: boolean;
  onClose: () => void;
  defaultValues?: BookFormInput & { id?: string };
  mode?: "create" | "edit";
};

export function BookFormDialog({ open, onClose, defaultValues, mode = "create" }: Props) {
  const [form, setForm] = useState<BookFormInput>(defaultValues ?? {
    title: "",
    author: "",
    category: "ግጥም",
    year: "",
    description: "",
    filePath: ""
  });
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    const result = bookSchema.safeParse(form);
    if (!result.success) {
      setErr(result.error.errors[0]?.message ?? "Validation error");
      return;
    }
    setLoading(true);
    try {
      if (mode === "create") {
        await createBook(form);
      } else if (defaultValues?.id) {
        await updateBook(defaultValues.id, form);
      }
      onClose();
    } catch (e: any) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{mode === "create" ? "Add Book" : "Edit Book"}</DialogTitle>
        </DialogHeader>
        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <input
            className="border px-2 py-1 rounded"
            placeholder="Title"
            value={form.title}
            onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
            required
          />
          <input
            className="border px-2 py-1 rounded"
            placeholder="Author"
            value={form.author}
            onChange={e => setForm(f => ({ ...f, author: e.target.value }))}
            required
          />
          <select
            className="border px-2 py-1 rounded"
            value={form.category}
            onChange={e => setForm(f => ({ ...f, category: e.target.value as any }))}
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
          <input
            className="border px-2 py-1 rounded"
            placeholder="Year"
            value={form.year}
            onChange={e => setForm(f => ({ ...f, year: e.target.value }))}
            required
          />
          <textarea
            className="border px-2 py-1 rounded"
            placeholder="Description"
            value={form.description}
            onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
            required
          />
          <input
            className="border px-2 py-1 rounded"
            placeholder="PDF URL"
            value={form.filePath}
            onChange={e => setForm(f => ({ ...f, filePath: e.target.value }))}
            required
          />
          {err && <div className="text-red-500 text-sm">{err}</div>}
          <Button type="submit" disabled={loading}>{mode === "create" ? "Add" : "Update"}</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}