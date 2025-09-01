import { z } from "zod";

export const ethiopianMonths = [
  "መስከረም", "ጥቅምት", "ኅዳር", "ታኅሣሥ", "ጥር", "የካቲት",
  "መጋቢት", "ሚያዝያ", "ግንቦት", "ሰኔ", "ሐምሌ", "ነሐሴ"
];

export const planner1Schema = z.object({
  id: z.string().optional(),
  task: z.string().min(2, "Task is required"),
  measure: z.string().min(1, "Measure is required"),
  quantity: z.string().min(1, "Quantity required"),
  collaborator: z.string().min(1, "Collaborator required"),
  budgetRequested: z.string().min(1, "Budget requested"),
  approvedCost: z.string().min(1, "Approved cost"),
  approvedIncome: z.string().min(1, "Approved income"),
  year: z.string().min(4, "Year required"),
  months: z.record(z.enum(ethiopianMonths), z.boolean())
});

export type Planner1FormInput = z.infer<typeof planner1Schema>;