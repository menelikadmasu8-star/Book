"use server";
import { readJson, writeJson } from "@/lib/db";
import { planner1Schema, Planner1FormInput, ethiopianMonths } from "@/lib/planner1Schema";
import { v4 as uuidv4 } from "uuid";

const PLANNER1_FILE = "planner1.json";

export async function getPlannerItems(year: string) {
  const all = await readJson<Planner1FormInput[]>(PLANNER1_FILE);
  return all.filter(item => item.year === year);
}

export async function createPlannerItem(data: Planner1FormInput) {
  const result = planner1Schema.safeParse(data);
  if (!result.success) throw result.error;
  const all = await readJson<Planner1FormInput[]>(PLANNER1_FILE);
  const newItem = { ...result.data, id: uuidv4() };
  all.push(newItem);
  await writeJson(PLANNER1_FILE, all);
  return newItem;
}

export async function updatePlannerItem(id: string, data: Planner1FormInput) {
  const result = planner1Schema.safeParse(data);
  if (!result.success) throw result.error;
  const all = await readJson<Planner1FormInput[]>(PLANNER1_FILE);
  const idx = all.findIndex(i => i.id === id);
  if (idx === -1) throw new Error("Item not found");
  all[idx] = { ...all[idx], ...result.data, id };
  await writeJson(PLANNER1_FILE, all);
  return all[idx];
}

export async function deletePlannerItem(id: string) {
  let all = await readJson<Planner1FormInput[]>(PLANNER1_FILE);
  all = all.filter(i => i.id !== id);
  await writeJson(PLANNER1_FILE, all);
  return true;
}