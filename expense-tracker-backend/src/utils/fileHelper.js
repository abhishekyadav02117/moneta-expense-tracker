import fs from "node:fs/promises";
import path from "node:path";

const FILE_PATH = "src/data/expenses.json";

export async function getExpensesFromFile() {
    try {
        const raw = await fs.readFile(FILE_PATH, "utf8");
        return JSON.parse(raw) || [];
    } catch (error) {
        if (error.code === "ENOENT") {
            await fs.mkdir(path.dirname(FILE_PATH), { recursive: true });
            await fs.writeFile(FILE_PATH, "[]");
            return [];
        }
        throw error;
    }
}

export async function writeExpensesToFile(data) {
    await fs.mkdir(path.dirname(FILE_PATH), { recursive: true });
    await fs.writeFile(FILE_PATH, JSON.stringify(data, null, 2));
}