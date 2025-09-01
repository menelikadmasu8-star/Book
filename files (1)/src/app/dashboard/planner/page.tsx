"use client";
import { useEffect, useState } from "react";
import { getPlannerItems, deletePlannerItem } from "./actions";
import { PlannerFormDialog } from "./PlannerFormDialog";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Edit, FilePlus2 } from "lucide-react";
import { Planner1FormInput, ethiopianMonths } from "@/lib/planner1Schema";
import { getSignatures, saveSignatures } from "./signaturesActions";
import { Card } from "@/components/ui/card";

export default function Planner1Page() {
  const thisYear = new Date().getFullYear().toString();
  const [year, setYear] = useState(thisYear);
  const [items, setItems] = useState<(Planner1FormInput & { id: string })[]>([]);
  const [open, setOpen] = useState(false);
  const [editItem, setEditItem] = useState<Planner1FormInput & { id?: string } | null>(null);

  // Officer signatures state
  const [prepOfficer, setPrepOfficer] = useState("");
  const [reviewOfficer, setReviewOfficer] = useState("");
  const [savingSignatures, setSavingSignatures] = useState(false);

  async function load() {
    setItems(await getPlannerItems(year));
    // Load signatures for the year
    const sig = await getSignatures(year);
    setPrepOfficer(sig?.prepOfficer || "");
    setReviewOfficer(sig?.reviewOfficer || "");
  }
  useEffect(() => { load(); }, [year, open]);

  async function handleSaveSignatures() {
    setSavingSignatures(true);
    await saveSignatures(year, prepOfficer, reviewOfficer);
    setSavingSignatures(false);
  }

  const tableHeaders = [
    "ተ.ቁ", "ተግባር", "መለኪያ", "ብዛት", "ተባባሪ", "የተጠየቀ በጀት", "የተፈቀደ ወጪ", "የተፈቀደ ገቢ",
    ...ethiopianMonths
  ];

  return (
    <div>
      <div className="flex gap-4 mb-4 items-center">
        <h1 className="text-2xl font-bold">አመታዊ የስራ እቅድ</h1>
        <select value={year} onChange={e => setYear(e.target.value)} className="border rounded px-2 py-1">
          {[...Array(10)].map((_, i) => {
            const y = (parseInt(thisYear) - 5 + i).toString();
            return <option key={y} value={y}>{y}</option>;
          })}
        </select>
        <Button onClick={() => { setOpen(true); setEditItem(null); }}><Plus />አዲስ እቅድ</Button>
        <Button variant="outline" onClick={() => window.print()}>Print</Button>
      </div>

      {items.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-24 my-8 bg-gray-50">
          <FilePlus2 size={48} className="text-gray-400 mb-4" />
          <div className="text-lg font-semibold mb-1">ለ{year} ዓ.ም አቅድ ስርዓት አልተዘጋጀም</div>
          <div className="text-gray-500 mb-6">ለሚሞላ አቅድ እባክዎትን ይጫኑ።</div>
          <Button onClick={() => { setOpen(true); setEditItem(null); }}>አዲስ የስራ እቅድ ይጨምሩ</Button>
        </Card>
      ) : (
        <div className="overflow-auto">
          <table className="table-auto min-w-full border bg-white text-xs">
            <thead>
              <tr>
                {tableHeaders.map((h, idx) => (
                  <th
                    key={h}
                    className={`border px-2 py-2 ${idx >= 8 ? "bg-yellow-100 font-semibold" : "bg-gray-100"}`}
                  >
                    {h}
                  </th>
                ))}
                <th className="border px-2 py-2 bg-gray-100">እርምጃዎች</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, idx) => (
                <tr key={item.id}>
                  <td className="border px-2">{idx + 1}</td>
                  <td className="border px-2">{item.task}</td>
                  <td className="border px-2">{item.measure}</td>
                  <td className="border px-2">{item.quantity}</td>
                  <td className="border px-2">{item.collaborator}</td>
                  <td className="border px-2">{item.budgetRequested}</td>
                  <td className="border px-2">{item.approvedCost}</td>
                  <td className="border px-2">{item.approvedIncome}</td>
                  {ethiopianMonths.map(m => (
                    <td
                      key={m}
                      className={
                        `border px-2 text-center ${item.months[m] ? "bg-yellow-100" : ""}`
                      }
                    >
                      {item.months[m] ? "✔" : ""}
                    </td>
                  ))}
                  <td className="border px-2 flex gap-1">
                    <Button size="sm" variant="outline" onClick={() => { setEditItem(item); setOpen(true); }}><Edit size={14} /></Button>
                    <Button size="sm" variant="outline" onClick={async () => { await deletePlannerItem(item.id!); load(); }}><Trash2 size={14} /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Officer signature fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
        <div>
          <label className="font-semibold text-sm mb-2 block">የአዘጋጅ ሰም:</label>
          <input
            className="border rounded px-3 py-2 w-full"
            value={prepOfficer}
            onChange={e => setPrepOfficer(e.target.value)}
            placeholder="ስም አስገባ..."
          />
        </div>
        <div>
          <label className="font-semibold text-sm mb-2 block">የአቅራቢ ሰም:</label>
          <input
            className="border rounded px-3 py-2 w-full"
            value={reviewOfficer}
            onChange={e => setReviewOfficer(e.target.value)}
            placeholder="ስም አስገባ..."
          />
        </div>
      </div>
      <div className="flex justify-end mt-2">
        <Button className="flex gap-2 items-center" onClick={handleSaveSignatures} disabled={savingSignatures}>
          <span> Save Signatures</span>
        </Button>
      </div>
      <PlannerFormDialog
        open={open}
        onClose={() => { setOpen(false); setEditItem(null); load(); }}
        defaultValues={editItem || undefined}
        mode={editItem ? "edit" : "create"}
        year={year}
      />
    </div>
  );
}