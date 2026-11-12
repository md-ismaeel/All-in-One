import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log(__filename);

console.log("Separator:", path.sep);

const filePath = path.join("/xyz", "content", "text.txt");
const base = path.basename(filePath);

console.log("File path:", filePath);
console.log("Base name:", base);

const absolute = path.resolve(__dirname, "xyz", "content", "text.txt");

console.log("Absolute path:", absolute);

