"use server";
import { readJson, writeJson } from "@/lib/db";

const SIGNATURES_FILE = "planner1_signatures.json";

// Save signatures per year
export async function saveSignatures(year: string, prepOfficer: string, reviewOfficer: string) {
  let data = await readJson<Record<string, { prepOfficer: string; reviewOfficer: string }>>(SIGNATURES_FILE);
  data = data || {};
  data[year] = { prepOfficer, reviewOfficer };
  await writeJson(SIGNATURES_FILE, data);
}

// Get signatures for a year
export async function getSignatures(year: string) {
  const data = await readJson<Record<string, { prepOfficer: string; reviewOfficer: string }>>(SIGNATURES_FILE);
  return data?.[year] || { prepOfficer: "", reviewOfficer: "" };
}