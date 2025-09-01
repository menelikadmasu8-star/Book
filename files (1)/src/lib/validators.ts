import { z } from "zod";

export const bookSchema = z.object({
  id: z.string().optional(), // optional for create
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author is required"),
  category: z.enum(["ግጥም", "ወግ", "ድራማ", "መነባንብ", "መጣጥፍ", "ሌሎች መፅሐፍት"]),
  year: z.string().min(1, "Year is required"),
  description: z.string().optional().default(""),
  filePath: z.string().url("Must be a valid URL").optional().or(z.literal("")).default(""),
  comments: z.array(z.string()).optional().default([]),
});

export type BookInput = z.infer<typeof bookSchema>;

const ethiopianMonths = [
  "Meskerem", "Tikimt", "Hidar", "Tahsas", "Tir", "Yekatit", "Megabit",
  "Miyazya", "Ginbot", "Sene", "Hamle", "Nehase"
] as const;

export const monthsObjectSchema = z.record(z.boolean()).refine(obj => {
  return ethiopianMonths.every(m => m in obj);
}, { message: "Months object must contain all 12 Ethiopian months" });

export const planner1ItemSchema = z.object({
  id: z.string().optional(),
  task: z.string().min(1),
  measure: z.string().min(1),
  quantity: z.string().min(1),
  collaborator: z.string().optional().default(""),
  budgetRequested: z.string().optional().default(""),
  approvedCost: z.string().optional().default(""),
  approvedIncome: z.string().optional().default(""),
  year: z.string().min(4),
  months: monthsObjectSchema,
});

export type Planner1Input = z.infer<typeof planner1ItemSchema>;

export const planner2ItemSchema = z.object({
  id: z.string().optional(),
  activity: z.string().min(1),
  measure: z.string().min(1),
  annualPlan: z.string().optional().default(""),
  approvedBudget: z.string().optional().default(""),
  performance: z.string().optional().default(""),
  executionPercentage: z.string().optional().default(""),
  year: z.string().min(4),
});

export type Planner2Input = z.infer<typeof planner2ItemSchema>;