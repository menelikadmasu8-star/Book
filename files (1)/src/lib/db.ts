import fs from "fs/promises";
import path from "path";

const dataDir = path.join(process.cwd(), "src", "lib");

async function ensureDataDir() {
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }
}

export async function readJson<T>(file: string): Promise<T> {
  await ensureDataDir();
  const filePath = path.join(dataDir, file);
  try {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data) as T;
  } catch (err) {
    // If file doesn't exist or is invalid, return default empty array/object.
    return ([] as unknown) as T;
  }
}

export async function writeJson<T>(file: string, data: T): Promise<void> {
  await ensureDataDir();
  const filePath = path.join(dataDir, file);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
}