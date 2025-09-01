"use client";
import { Button } from "@/components/ui/button";
import { BookFormData } from "@/lib/zodSchemas";
import { Eye, Edit, Trash2, MessageCircle } from "lucide-react";

type Props = {
  book: BookFormData;
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onComment: () => void;
};

export function BookCard({ book, onView, onEdit, onDelete, onComment }: Props) {
  return (
    <div className="bg-white rounded shadow p-4 flex flex-col">
      <div className="font-bold text-lg">{book.title}</div>
      <div className="text-sm text-gray-700">{book.author} • {book.year}</div>
      <div className="text-xs mt-1 text-primary">{book.category}</div>
      <div className="flex-1 text-xs mt-2">{book.description}</div>
      <div className="flex gap-2 mt-4">
        <Button size="sm" variant="outline" onClick={onView}><Eye size={16} /></Button>
        <Button size="sm" variant="outline" onClick={onEdit}><Edit size={16} /></Button>
        <Button size="sm" variant="outline" onClick={onComment}><MessageCircle size={16} /></Button>
        <Button size="sm" variant="outline" onClick={onDelete}><Trash2 size={16} color="red" /></Button>
      </div>
    </div>
  );
}