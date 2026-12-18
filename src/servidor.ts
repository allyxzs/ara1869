import { createServer } from "node:http";
import { analyze, demo } from "./core.ts";
import { PAGE } from "./pagina.ts";
export const PORT = 18690;
function send(res: any, status: number, type: string, body: string) {
  res.writeHead(status, { "Content-Type": type }); res.end(body);
}
export function handler(req: any, res: any) {
  const url = new URL(req.url || "/", "http://127.0.0.1");
  if (req.method === "GET" && url.pathname === "/") return send(res, 200, "text/html; charset=utf-8", PAGE);
  if (req.method === "GET" && url.pathname === "/api/health")
    return send(res, 200, "application/json", JSON.stringify({ ok: true, agente: "ara1869", porta: PORT }));
  if (req.method === "GET" && url.pathname === "/api/demo")
    return send(res, 200, "application/json", JSON.stringify(demo()));
  if (req.method === "POST" && url.pathname === "/api/plan") {
    let body = ""; req.on("data", (c: any) => { body += c; if (body.length > 65536) req.destroy(); });
    req.on("end", () => { try { send(res, 200, "application/json", JSON.stringify(analyze(JSON.parse(body || "{}")))); }
      catch (e: any) { send(res, 400, "application/json", JSON.stringify({ error: String(e.message || e) })); } });
    return;
  }
  return send(res, 404, "application/json", JSON.stringify({ error: "not_found" }));
}
export function serve() {
  createServer(handler).listen(PORT, "127.0.0.1", () =>
    console.log("ARA 1869 Bus Terminals Notebook at http://127.0.0.1:" + PORT));
}
