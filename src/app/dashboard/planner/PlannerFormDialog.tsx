"use client";
import { useState } from "react";
import { planner1Schema, Planner1FormInput, ethiopianMonths } from "@/lib/planner1Schema";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { createPlannerItem, updatePlannerItem } from "./actions";

type Props = {
  open: boolean;
  onClose: () => void;
  defaultValues?: Planner1FormInput & { id?: string };
  mode?: "create" | "edit";
  year: string;
};

export function PlannerFormDialog({ open, onClose, defaultValues, mode = "create", year }: Props) {
  const [form, setForm] = useState<Planner1FormInput>(
    defaultValues ?? {
      task: "",
      measure: "",
      quantity: "",
      collaborator: "",
      budgetRequested: "",
      approvedCost: "",
      approvedIncome: "",
      year,
      months: Object.fromEntries(ethiopianMonths.map(m => [m, false]))
    }
  );
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    const result = planner1Schema.safeParse(form);
    if (!result.success) {
      setErr(result.error.errors[0]?.message ?? "Validation error");
      return;
    }
    setLoading(true);
    try {
      if (mode === "create") {
        await createPlannerItem(form);
      } else if (defaultValues?.id) {
        await updatePlannerItem(defaultValues.id, form);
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
          <DialogTitle>{mode === "create" ? "Add Plan Item" : "Edit Plan Item"}</DialogTitle>
        </DialogHeader>
        <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
          <input className="border px-2 py-1 rounded" placeholder="Task"
            value={form.task}
            onChange={e => setForm(f => ({ ...f, task: e.target.value }))} />
          <input className="border px-2 py-1 rounded" placeholder="Measure"
            value={form.measure}
            onChange={e => setForm(f => ({ ...f, measure: e.target.value }))} />
          <input className="border px-2 py-1 rounded" placeholder="Quantity"
            value={form.quantity}
            onChange={e => setForm(f => ({ ...f, quantity: e.target.value }))} />
          <input className="border px-2 py-1 rounded" placeholder="Collaborator"
            value={form.collaborator}
            onChange={e => setForm(f => ({ ...f, collaborator: e.target.value }))} />
          <input className="border px-2 py-1 rounded" placeholder="Budget Requested"
            value={form.budgetRequested}
            onChange={e => setForm(f => ({ ...f, budgetRequested: e.target.value }))} />
          <input className="border px-2 py-1 rounded" placeholder="Approved Cost"
            value={form.approvedCost}
            onChange={e => setForm(f => ({ ...f, approvedCost: e.target.value }))} />
          <input className="border px-2 py-1 rounded" placeholder="Approved Income"
            value={form.approvedIncome}
            onChange={e => setForm(f => ({ ...f, approvedIncome: e.target.value }))} />
          <div className="flex flex-wrap gap-2">
            {ethiopianMonths.map(month => (
              <label key={month} className="flex items-center gap-1 text-xs">
                <input
                  type="checkbox"
                  checked={form.months[month]}
                  onChange={e => setForm(f => ({
                    ...f,
                    months: { ...f.months, [month]: e.target.checked }
                  }))}
                />
                {month}
              </label>
            ))}
          </div>
          {err && <div className="text-red-500 text-sm">{err}</div>}
          <Button type="submit" disabled={loading}>{mode === "create" ? "Add" : "Update"}</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}