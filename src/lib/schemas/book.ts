import { z } from "zod";

// Amharic categories
export const bookCategories = [
  "ግጥም",
  "ወግ",
  "ድራማ",
  "መነባንብ",
  "መጣጥፍ",
  "ሌሎች መፅሐፍት"
] as const;

export const BookSchema = z.object({
  id: z.string().optional(), // Will be auto-generated for new books
  title: z.string().min(2, "የመጽሐፉን ስም ያስገቡ"),
  author: z.string().min(2, "የጸሐፊውን ስም ያስገቡ"),
  category: z.enum(bookCategories),
  year: z.string().min(3, "ዓመቱን ያስገቡ"),
  description: z.string().min(5, "መግለጫውን ያስገቡ"),
  filePath: z.string().url("PDF ዩአርኤል ያስገቡ"),
  comments: z.array(z.string()).optional()
});

export type BookFormValues = z.infer<typeof BookSchema>;