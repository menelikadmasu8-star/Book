"use server";
import { readJson, writeJson } from "@/lib/db";
import { planner2Schema, Planner2FormInput } from "@/lib/planner2Schema";
import { v4 as uuidv4 } from "uuid";

const PLANNER2_FILE = "planner2.json";
const PLANNER2_SIGN_FILE = "planner2_signatures.json";

export async function getPlanner2Items(year: string, department: string, planMonth: string) {
  const all = await readJson<Planner2FormInput[]>(PLANNER2_FILE);
  return all.filter(item =>
    item.year === year &&
    (!department || item.department === department) &&
    (!planMonth || item.planMonth === planMonth)
  );
}

export async function createPlanner2Item(data: Planner2FormInput) {
  const result = planner2Schema.safeParse(data);
  if (!result.success) throw result.error;
  const all = await readJson<Planner2FormInput[]>(PLANNER2_FILE);
  const newItem = { ...result.data, id: uuidv4() };
  all.push(newItem);
  await writeJson(PLANNER2_FILE, all);
  return newItem;
}

export async function updatePlanner2Item(id: string, data: Planner2FormInput) {
  const result = planner2Schema.safeParse(data);
  if (!result.success) throw result.error;
  const all = await readJson<Planner2FormInput[]>(PLANNER2_FILE);
  const idx = all.findIndex(i => i.id === id);
  if (idx === -1) throw new Error("Item not found");
  all[idx] = { ...all[idx], ...result.data, id };
  await writeJson(PLANNER2_FILE, all);
  return all[idx];
}

export async function deletePlanner2Item(id: string) {
  let all = await readJson<Planner2FormInput[]>(PLANNER2_FILE);
  all = all.filter(i => i.id !== id);
  await writeJson(PLANNER2_FILE, all);
  return true;
}

// Signature save/load
export async function savePlanner2Signatures(year: string, department: string, officer: string, signature: string) {
  let data = await readJson<Record<string, { officer: string; signature: string }>>(PLANNER2_SIGN_FILE);
  data = data || {};
  const key = `${year}-${department}`;
  data[key] = { officer, signature };
  await writeJson(PLANNER2_SIGN_FILE, data);
}
export async function getPlanner2Signatures(year: string, department: string) {
  const data = await readJson<Record<string, { officer: string; signature: string }>>(PLANNER2_SIGN_FILE);
  const key = `${year}-${department}`;
  return data?.[key] || { officer: "", signature: "" };
}