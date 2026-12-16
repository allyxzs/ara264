
import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, demoDados, graficoSvg, mascarar } from "../src/nucleo.ts";
import { criarServidor } from "../src/servidor.ts";
test("demo: valores e técnicas", () => {
  const r = analisar(demoDados());
  assert.equal(r.tecnicas.length, 5);
  assert.equal(r.estoque_total, 68);
  assert.equal(r.valor_encomendas_centavos, 2 * 18000 + 6 * 8500 + 4 * 5400);
  assert.equal(r.bancas, 30);
});
test("avisos de estoque, urgência e produção", () => {
  const j = analisar(demoDados()).avisos.join(" ");
  assert.match(j, /estoque baixo/); assert.match(j, /urgente/); assert.match(j, /produzir 2/);
});
test("mascaramento", () => {
  assert.ok(!mascarar("segredo-ficticio-264").includes("segredo"));
  assert.ok(!JSON.stringify(analisar(demoDados())).includes("segredo"));
});
test("grafico determinístico", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.match(graficoSvg(), /Artesanato em Rede/);
});
test("vazio não quebra", () => assert.equal(analisar({}).pecas, 0));
test("servidor health/demo/POST/página", async () => {
  const srv = criarServidor();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const porta = (srv.address() as { port: number }).port;
  try {
    const h = await (await fetch(`http://127.0.0.1:${porta}/api/health`)).json();
    assert.deepEqual(h, { ok: true, agente: "ara264", porta: 2640 });
    const d = await (await fetch(`http://127.0.0.1:${porta}/api/demo`)).json();
    assert.equal(d.resultado.pecas, 5);
    const p = await (await fetch(`http://127.0.0.1:${porta}/api/organizar`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(demoDados()),
    })).json();
    assert.equal(p.agente, "ara264");
    const pagina = await (await fetch(`http://127.0.0.1:${porta}/`)).text();
    assert.match(pagina, /Artesanato em Rede/);
  } finally { srv.close(); }
});
