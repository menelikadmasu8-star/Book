"use client";
import { useState, useEffect } from "react";
import { planner2Schema, Planner2FormInput } from "@/lib/planner2Schema";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { createPlanner2Item, updatePlanner2Item } from "./actions";

type Props = {
  open: boolean;
  onClose: () => void;
  defaultValues?: Planner2FormInput & { id?: string };
  mode?: "create" | "edit";
  year: string;
  department: string;
  planMonth: string;
};

export function Planner2FormDialog({
  open, onClose, defaultValues, mode = "create", year, department, planMonth
}: Props) {
  const [form, setForm] = useState<Planner2FormInput>(
    defaultValues ?? {
      activity: "",
      measure: "",
      annualPlan: "",
      approvedBudget: "",
      performance: "",
      executionPercentage: "",
      year,
      department,
      planMonth
    }
  );
  useEffect(() => {
    if (defaultValues) setForm(defaultValues);
    // eslint-disable-next-line
  }, [defaultValues]);

  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    const result = planner2Schema.safeParse(form);
    if (!result.success) {
      setErr(result.error.errors[0]?.message ?? "Validation error");
      return;
    }
    setLoading(true);
    try {
      if (mode === "create") {
        await createPlanner2Item(form);
      } else if (defaultValues?.id) {
        await updatePlanner2Item(defaultValues.id, form);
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
          <DialogTitle>{mode === "create" ? "Add Item" : "Edit Item"}</DialogTitle>
        </DialogHeader>
        <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
          <input className="border px-2 py-1 rounded" placeholder="የተፈጸመው የአመቱ ስራ ተግባር"
            value={form.activity}
            onChange={e => setForm(f => ({ ...f, activity: e.target.value }))} />
          <input className="border px-2 py-1 rounded" placeholder="መለኪያ"
            value={form.measure}
            onChange={e => setForm(f => ({ ...f, measure: e.target.value }))} />
          <input className="border px-2 py-1 rounded" placeholder="አመታዊ እቅድ"
            value={form.annualPlan}
            onChange={e => setForm(f => ({ ...f, annualPlan: e.target.value }))} />
          <input className="border px-2 py-1 rounded" placeholder="የተፈቀደ በጀት"
            value={form.approvedBudget}
            onChange={e => setForm(f => ({ ...f, approvedBudget: e.target.value }))} />
          <input className="border px-2 py-1 rounded" placeholder="ውጤት"
            value={form.performance}
            onChange={e => setForm(f => ({ ...f, performance: e.target.value }))} />
          <input className="border px-2 py-1 rounded" placeholder="አስፈጻሚነት (%)"
            value={form.executionPercentage}
            onChange={e => setForm(f => ({ ...f, executionPercentage: e.target.value }))} />
          {err && <div className="text-red-500 text-sm">{err}</div>}
          <Button type="submit" disabled={loading}>{mode === "create" ? "Add" : "Update"}</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}