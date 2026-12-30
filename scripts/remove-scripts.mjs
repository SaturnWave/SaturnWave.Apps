// Runs after `next build`. The pages are plain documents: nothing on them needs JavaScript, yet Next.js adds its own
// to every page. This takes it out of the exported HTML, so that the site can forbid scripts altogether (vercel.json).
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const outputFolder = "out";
const scriptElement = /<script\b[^>]*>[\s\S]*?<\/script>/g;
const scriptPreload = /<link\b[^>]*\bas="script"[^>]*>/g;

const files = await readdir(outputFolder, { recursive: true });
const pages = files.filter((file) => file.endsWith(".html"));
if (pages.length === 0) throw new Error(`No pages in ${outputFolder}/: did "next build" run?`);

for (const page of pages) {
  const path = join(outputFolder, page);
  const html = (await readFile(path, "utf8")).replace(scriptElement, "").replace(scriptPreload, "");
  if (/<script\b/i.test(html)) throw new Error(`${path} still contains a script`);
  await writeFile(path, html);
}
console.log(`Removed the scripts from ${pages.length} pages.`);
