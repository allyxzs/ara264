
import { createServer, type Server } from "node:http";
import { analisar, demoDados, type Rede } from "./nucleo.ts";
import { PAGINA } from "./pagina.ts";
export function criarServidor(): Server {
  return createServer((req, res) => {
    const json = (obj: unknown, code = 200) => {
      res.writeHead(code, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(obj));
    };
    if (req.url === "/api/health") return json({ ok: true, agente: "ara264", porta: 2640 });
    if (req.url === "/api/demo") {
      const dados = demoDados();
      return json({ dados, resultado: analisar(dados) });
    }
    if (req.url === "/api/organizar" && req.method === "POST") {
      let corpo = "";
      req.on("data", (c) => (corpo += c));
      req.on("end", () => {
        try { json(analisar(JSON.parse(corpo || "{}") as Rede)); }
        catch { json({ erro: "JSON inválido" }, 400); }
      });
      return;
    }
    if (req.url === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      return res.end(PAGINA);
    }
    json({ erro: "não encontrado" }, 404);
  });
}
export function serve(porta = 2640): void {
  criarServidor().listen(porta, "127.0.0.1", () =>
    console.log(`ARA 264 Artesanato em Rede em http://127.0.0.1:${porta}`));
}
