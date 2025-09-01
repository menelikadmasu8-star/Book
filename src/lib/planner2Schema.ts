import { z } from "zod";

export const planner2Schema = z.object({
  id: z.string().optional(),
  activity: z.string().min(2, "Activity required"),
  measure: z.string().min(1, "Measure required"),
  annualPlan: z.string().min(1, "Annual plan required"),
  approvedBudget: z.string().min(1, "Approved budget required"),
  performance: z.string().min(1, "Performance required"),
  executionPercentage: z.string().min(1, "Execution % required"),
  year: z.string().min(4, "Year required"),
  department: z.string().optional(),
  planMonth: z.string().optional()
});

export type Planner2FormInput = z.infer<typeof planner2Schema>;