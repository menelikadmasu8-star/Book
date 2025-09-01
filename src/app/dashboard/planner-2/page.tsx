"use client";
import { useEffect, useState } from "react";
import {
  getPlanner2Items, deletePlanner2Item,
  getPlanner2Signatures, savePlanner2Signatures
} from "./actions";
import { Planner2FormDialog } from "./Planner2FormDialog";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Edit, FilePlus2 } from "lucide-react";
import { Planner2FormInput } from "@/lib/planner2Schema";
import { Card } from "@/components/ui/card";

export default function Planner2Page() {
  const thisYear = new Date().getFullYear().toString();
  const [year, setYear] = useState(thisYear);
  const [department, setDepartment] = useState("");
  const [planMonth, setPlanMonth] = useState("");
  const [items, setItems] = useState<(Planner2FormInput & { id: string })[]>([]);
  const [open, setOpen] = useState(false);
  const [editItem, setEditItem] = useState<Planner2FormInput & { id?: string } | null>(null);

  // Signatures
  const [officer, setOfficer] = useState("");
  const [signature, setSignature] = useState("");
  const [savingSignatures, setSavingSignatures] = useState(false);

  async function load() {
    setItems(await getPlanner2Items(year, department, planMonth));
    const sig = await getPlanner2Signatures(year, department);
    setOfficer(sig?.officer || "");
    setSignature(sig?.signature || "");
  }
  useEffect(() => { load(); }, [year, open, department, planMonth]);

  // Table headers
  const tableHeaders = [
    "ተ.ቁ", "የተፈጸመው የአመቱ ስራ ተግባር", "መለኪያ", "አመታዊ እቅድ", "የተፈቀደ በጀት", "ውጤት", "አስፈጻሚነት (%)"
  ];

  async function handleSaveSignatures() {
    setSavingSignatures(true);
    await savePlanner2Signatures(year, department, officer, signature);
    setSavingSignatures(false);
  }

  return (
    <div className="print:bg-white print:p-0">

      {/* Header and filters */}
      <div className="flex flex-col gap-2 mb-4 print:hidden">
        <div className="text-center font-bold text-lg mb-1">
          የሠንበት ት/ቤት የአፈፃፀም ዝርዝር ሪፖርት እና ማኅበረሰብ ውጤት የታዘዘ ዓመት
        </div>
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1">
            <label className="text-sm font-semibold">የመምህራን ት/ቤት:</label>
            <input
              className="border rounded px-4 py-2 w-full text-base"
              value={department}
              onChange={e => setDepartment(e.target.value)}
              placeholder="የመምህራን ት/ቤት ስም"
            />
          </div>
          <div className="flex-1">
            <label className="text-sm font-semibold">የታዘዘው ወር:</label>
            <input
              className="border rounded px-4 py-2 w-full text-base"
              value={planMonth}
              onChange={e => setPlanMonth(e.target.value)}
              placeholder="ወር"
            />
          </div>
          <div>
            <input
              type="number"
              className="border rounded px-4 py-2 w-24 text-base"
              value={year}
              min="2000"
              max="2100"
              onChange={e => setYear(e.target.value)}
            />
          </div>
          <Button className="py-2 px-4 text-base" onClick={() => { setOpen(true); setEditItem(null); }}>
            <Plus /> Add Item
          </Button>
          <Button className="py-2 px-4 text-base" variant="outline" onClick={() => window.print()}>Print</Button>
        </div>
      </div>

      {/* Responsive Table / Card */}
      <div className="sm:block hidden overflow-x-auto w-full">
        <table className="min-w-full border text-xs md:text-sm bg-white">
          <thead>
            <tr>
              {tableHeaders.map((h, idx) => (
                <th key={h} className="border px-2 py-2 bg-gray-100">{h}</th>
              ))}
              <th className="border px-2 py-2 bg-gray-100 print:hidden">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan={tableHeaders.length + 1}>
                  <Card className="flex flex-col items-center justify-center py-24 my-8 bg-gray-50 print:hidden">
                    <FilePlus2 size={48} className="text-gray-400 mb-4" />
                    <div className="text-lg font-semibold mb-1">No Items Found for {year}</div>
                    <div className="text-gray-500 mb-6">Get started by adding a new item for this year.</div>
                    <Button onClick={() => { setOpen(true); setEditItem(null); }}>Add Your First Item</Button>
                  </Card>
                </td>
              </tr>
            ) : (
              items.map((item, idx) => (
                <tr key={item.id}>
                  <td className="border px-2">{idx + 1}</td>
                  <td className="border px-2">{item.activity}</td>
                  <td className="border px-2">{item.measure}</td>
                  <td className="border px-2">{item.annualPlan}</td>
                  <td className="border px-2">{item.approvedBudget}</td>
                  <td className="border px-2">{item.performance}</td>
                  <td className="border px-2">{item.executionPercentage}</td>
                  <td className="border px-2 flex gap-1 print:hidden">
                    <Button size="sm" variant="outline" onClick={() => { setEditItem(item); setOpen(true); }}><Edit size={14} /></Button>
                    <Button size="sm" variant="outline" onClick={async () => { await deletePlanner2Item(item.id!); load(); }}><Trash2 size={14} /></Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {/* Mobile Card View */}
      <div className="sm:hidden flex flex-col gap-2">
        {items.length === 0 ? (
          <Card className="flex flex-col items-center justify-center py-24 my-8 bg-gray-50 print:hidden">
            <FilePlus2 size={48} className="text-gray-400 mb-4" />
            <div className="text-lg font-semibold mb-1">No Items Found for {year}</div>
            <div className="text-gray-500 mb-6">Get started by adding a new item for this year.</div>
            <Button onClick={() => { setOpen(true); setEditItem(null); }}>Add Your First Item</Button>
          </Card>
        ) : (
          items.map((item, idx) => (
            <div key={item.id} className="bg-white rounded shadow border px-4 py-3">
              <div className="flex justify-between">
                <div className="font-bold">{item.activity}</div>
                <span className="text-xs text-gray-400">{idx + 1}</span>
              </div>
              <div className="text-xs mb-1">መለኪያ: {item.measure}</div>
              <div className="text-xs mb-1">አመታዊ እቅድ: {item.annualPlan}</div>
              <div className="text-xs mb-1">የተፈቀደ በጀት: {item.approvedBudget}</div>
              <div className="text-xs mb-1">ውጤት: {item.performance}</div>
              <div className="text-xs mb-1">አስፈጻሚነት: {item.executionPercentage}%</div>
              <div className="flex gap-2 mt-2">
                <Button size="sm" variant="outline" onClick={() => { setEditItem(item); setOpen(true); }}><Edit size={14} /></Button>
                <Button size="sm" variant="outline" onClick={async () => { await deletePlanner2Item(item.id!); load(); }}><Trash2 size={14} /></Button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Signature section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 print:mt-6">
        <div>
          <label className="font-semibold text-sm mb-2 block">የአዘጋጅ ሰም:</label>
          <input
            className="border rounded px-3 py-2 w-full print:border-none print:bg-white"
            value={officer}
            onChange={e => setOfficer(e.target.value)}
            placeholder="ስም አስገባ..."
          />
        </div>
        <div>
          <label className="font-semibold text-sm mb-2 block">ፊርማ:</label>
          <input
            className="border rounded px-3 py-2 w-full print:border-none print:bg-white"
            value={signature}
            onChange={e => setSignature(e.target.value)}
            placeholder="ፊርማ አስገባ..."
          />
        </div>
      </div>
      <div className="flex justify-end mt-2 print:hidden">
        <Button className="flex gap-2 items-center" onClick={handleSaveSignatures} disabled={savingSignatures}>
          <span> Save Signatures</span>
        </Button>
      </div>
      <Planner2FormDialog
        open={open}
        onClose={() => { setOpen(false); setEditItem(null); load(); }}
        defaultValues={editItem || undefined}
        mode={editItem ? "edit" : "create"}
        year={year}
        department={department}
        planMonth={planMonth}
      />
      <style jsx global>{`
        @media print {
          body, html {
            background: white !important;
          }
          .print\\:hidden { display: none !important; }
          .print\\:block { display: block !important; }
          .print\\:text-xs { font-size: 11px !important; }
          .print\\:bg-white { background: white !important; }
          .print\\:mt-6 { margin-top: 1.5rem !important; }
          .print\\:p-0 { padding: 0 !important; }
        }
      `}</style>
    </div>
  );
}