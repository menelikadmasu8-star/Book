"use client";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { bookSchema, BookFormData } from "@/lib/zodSchemas";
import { z } from "zod";

type Props = {
  open: boolean;
  initial?: BookFormData;
  onClose: () => void;
  onSubmit: (data: BookFormData) => Promise<void>;
};

const categories = [
  { value: "ግጥም", label: "ግጥም" },
  { value: "ወግ", label: "ወግ" },
  { value: "ድራማ", label: "ድራማ" },
  { value: "መነባንብ", label: "መነባንብ" },
  { value: "መጣጥፍ", label: "መጣጥፍ" },
  { value: "ሌሎች መፅሐፍት", label: "ሌሎች መፅሐፍት" }
];

export function BookFormDialog({ open, initial, onClose, onSubmit }: Props) {
  const [form, setForm] = useState<BookFormData>(initial || {
    title: "",
    author: "",
    category: "ግጥም",
    year: "",
    description: "",
    filePath: ""
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const result = bookSchema.safeParse(form);
    if (!result.success) {
      setError(result.error.errors[0].message);
      return;
    }
    setLoading(true);
    try {
      await onSubmit(form);
      setForm({
        title: "",
        author: "",
        category: "ግጥም",
        year: "",
        description: "",
        filePath: ""
      });
      onClose();
    } catch (err: any) {
      setError(err.message || "Error");
    }
    setLoading(false);
  }

  return (
    <Dialog open={open} onOpenChange={open => !open && onClose()}>
      <DialogContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <DialogHeader>
            <DialogTitle>{initial ? "Edit Book" : "Add Book"}</DialogTitle>
          </DialogHeader>
          <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required className="border rounded px-2 py-1" />
          <input name="author" placeholder="Author" value={form.author} onChange={handleChange} required className="border rounded px-2 py-1" />
          <select name="category" value={form.category} onChange={handleChange} required className="border rounded px-2 py-1">
            {categories.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
          <input name="year" placeholder="Year" value={form.year} onChange={handleChange} required className="border rounded px-2 py-1" />
          <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required className="border rounded px-2 py-1" />
          <input name="filePath" placeholder="PDF URL" value={form.filePath} onChange={handleChange} required className="border rounded px-2 py-1" />
          {error && <div className="text-red-500 text-sm">{error}</div>}
          <DialogFooter>
            <Button type="submit" disabled={loading}>{loading ? "Saving..." : "Save"}</Button>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}