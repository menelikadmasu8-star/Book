import { z } from "zod";

export const bookSchema = z.object({
  id: z.string().optional(), // id will be set server-side
  title: z.string().min(2, "Title is required"),
  author: z.string().min(2, "Author is required"),
  category: z.enum(["ግጥም", "ወግ", "ድራማ", "መነባንብ", "መጣጥፍ", "ሌሎች መፅሐፍት"]),
  year: z.string().min(4, "Year is required"),
  description: z.string().min(5, "Description is required"),
  filePath: z.string().url("Must be a valid PDF URL"),
  comments: z.array(z.string()).optional()
});

export type BookFormInput = z.infer<typeof bookSchema>;