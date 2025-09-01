"use client";
import { BookFormInput } from "@/lib/bookSchema";
import { Button } from "@/components/ui/button";
import { Eye, Edit, Trash2, MessageCircle } from "lucide-react";

type Props = {
  book: BookFormInput & { id: string };
  onEdit: () => void;
  onDelete: () => void;
  onView: () => void;
  onComment: () => void;
};

export function BookCard({ book, onEdit, onDelete, onView, onComment }: Props) {
  return (
    <div className="bg-white rounded shadow p-4 flex flex-col gap-2">
      <div className="font-bold text-primary">{book.title}</div>
      <div className="text-sm text-gray-600">{book.author} | {book.year}</div>
      <div className="text-xs text-gray-500">{book.category}</div>
      <div className="text-sm">{book.description}</div>
      <div className="flex gap-2 mt-2">
        <Button size="sm" variant="outline" onClick={onView}><Eye size={16}/>View</Button>
        <Button size="sm" variant="outline" onClick={onEdit}><Edit size={16}/>Edit</Button>
        <Button size="sm" variant="outline" onClick={onComment}><MessageCircle size={16}/>Comment</Button>
        <Button size="sm" variant="outline" onClick={onDelete}><Trash2 size={16}/>Delete</Button>
      </div>
    </div>
  );
}