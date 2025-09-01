import { z } from "zod";

export const bookSchema = z.object({
  id: z.string().optional(), // auto-generated for new books
  title: z.string().min(2, "Book title is required"),
  author: z.string().min(2, "Author is required"),
  category: z.enum(["ግጥም", "ወግ", "ድራማ", "መነባንብ", "መጣጥፍ", "ሌሎች መፅሐፍት"]),
  year: z.string().min(4, "Year is required"),
  description: z.string().min(5, "Description is required"),
  filePath: z.string().url("A valid PDF URL is required"),
  comments: z.array(z.string()).optional()
});

export type BookFormData = z.infer<typeof bookSchema>;