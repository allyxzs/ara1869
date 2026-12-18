import { readFileSync } from "node:fs";
import { analyze, demoText, graficoSvg } from "./core.ts";
import { serve } from "./servidor.ts";
const cmd = process.argv[2] || "demo";
if (cmd === "--version" || cmd === "version") console.log("ara1869 1.0.0");
else if (cmd === "demo") console.log(demoText());
else if (cmd === "grafico") process.stdout.write(graficoSvg());
else if (cmd === "serve") serve();
else if (cmd === "plan") {
  const file = process.argv[3];
  if (!file) { console.error("usage: ara1869 plan <file.json>"); process.exit(2); }
  try { console.log(JSON.stringify(analyze(JSON.parse(readFileSync(file, "utf-8"))), null, 2)); }
  catch (e: any) { console.error("error: " + (e.message || e)); process.exit(1); }
} else { console.error("usage: ara1869 [demo|plan <file.json>|grafico|serve|--version]"); process.exit(2); }
