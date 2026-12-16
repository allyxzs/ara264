
// Núcleo: feiras, peças/técnicas e encomendas coletivas.
export interface Peca { nome: string; tecnica: string; preco_centavos: number; estoque: number }
export interface Encomenda { peca: string; quantidade: number; prazo_dias: number; cliente?: string }
export interface Feira { nome: string; data: string; bancas: number; visitantes_esperados: number }
export interface Rede {
  nome?: string; referencia?: string; feiras?: Feira[]; pecas?: Peca[];
  encomendas?: Encomenda[]; contato_token?: string;
}
export function mascarar(v: unknown): string {
  const s = String(v ?? "");
  return s.length > 4 ? s.slice(0, 2) + "***" + s.slice(-1) : (s ? "***" : "");
}
export function demoDados(): Rede {
  return {
    nome: "Rede Mãos da Terra", referencia: "2026-12-16",
    feiras: [
      { nome: "Feira da Praça", data: "2026-12-20", bancas: 18, visitantes_esperados: 900 },
      { nome: "Mercado de Natal do Bairro", data: "2026-12-23", bancas: 12, visitantes_esperados: 650 },
    ],
    pecas: [
      { nome: "Bolsa de crochê", tecnica: "crochê", preco_centavos: 8500, estoque: 14 },
      { nome: "Vaso de barro pintado", tecnica: "cerâmica", preco_centavos: 6200, estoque: 9 },
      { nome: "Tapete de tear", tecnica: "tecelagem", preco_centavos: 18000, estoque: 3 },
      { nome: "Brinco de sementes", tecnica: "biojoia", preco_centavos: 3500, estoque: 40 },
      { nome: "Cesto de palha", tecnica: "trançado", preco_centavos: 5400, estoque: 2 },
    ],
    encomendas: [
      { peca: "Tapete de tear", quantidade: 2, prazo_dias: 5, cliente: "Escola do bairro" },
      { peca: "Bolsa de crochê", quantidade: 6, prazo_dias: 12, cliente: "Loja colaborativa" },
      { peca: "Cesto de palha", quantidade: 4, prazo_dias: 3, cliente: "Restaurante da esquina" },
    ],
    contato_token: "segredo-ficticio-264",
  };
}
export function analisar(d: Rede) {
  const feiras = d.feiras ?? [], pecas = d.pecas ?? [], encomendas = d.encomendas ?? [];
  const tecnicas = [...new Set(pecas.map((p) => p.tecnica))].sort();
  const estoqueTotal = pecas.reduce((s, p) => s + p.estoque, 0);
  const valorEstoque = pecas.reduce((s, p) => s + p.estoque * p.preco_centavos, 0);
  const preco = new Map(pecas.map((p) => [p.nome, p.preco_centavos]));
  const estoque = new Map(pecas.map((p) => [p.nome, p.estoque]));
  const valorEncomendas = encomendas.reduce((s, e) => s + e.quantidade * (preco.get(e.peca) ?? 0), 0);
  const avisos: string[] = [];
  for (const p of pecas) if (p.estoque <= 3) avisos.push(`estoque baixo: ${p.nome} (${p.estoque} un.)`);
  for (const e of encomendas) {
    if (e.prazo_dias <= 5) avisos.push(`encomenda urgente: ${e.quantidade}x ${e.peca} em ${e.prazo_dias} dia(s)`);
    if ((estoque.get(e.peca) ?? 0) < e.quantidade)
      avisos.push(`encomenda maior que o estoque: ${e.peca} pede ${e.quantidade}, há ${estoque.get(e.peca) ?? 0} — produzir ${e.quantidade - (estoque.get(e.peca) ?? 0)}`);
    if (!preco.has(e.peca)) avisos.push(`encomenda de peça desconhecida: ${e.peca}`);
  }
  return {
    agente: "ara264", nome: d.nome ?? "(sem nome)",
    feiras: feiras.length, bancas: feiras.reduce((s, f) => s + f.bancas, 0),
    visitantes_esperados: feiras.reduce((s, f) => s + f.visitantes_esperados, 0),
    pecas: pecas.length, tecnicas, estoque_total: estoqueTotal,
    valor_estoque_centavos: valorEstoque,
    encomendas: encomendas.length, valor_encomendas_centavos: valorEncomendas,
    contato_token_mascarado: mascarar(d.contato_token), avisos,
  };
}
export function reais(centavos: number): string {
  return "R$ " + (centavos / 100).toFixed(2).replace(".", ",");
}
export function imprimir(r: ReturnType<typeof analisar>): void {
  console.log(`🧶 ${r.nome} — feiras, técnicas e encomendas`);
  console.log(`Feiras: ${r.feiras} · bancas: ${r.bancas} · visitantes esperados: ${r.visitantes_esperados}`);
  console.log(`Peças: ${r.pecas} em ${r.tecnicas.length} técnicas (${r.tecnicas.join(", ")}) · estoque: ${r.estoque_total} un. (${reais(r.valor_estoque_centavos)})`);
  console.log(`Encomendas coletivas: ${r.encomendas} (${reais(r.valor_encomendas_centavos)})`);
  for (const a of r.avisos) console.log(`  ⚠ ${a}`);
  if (r.contato_token_mascarado) console.log(`  token de contato (mascarado): ${r.contato_token_mascarado}`);
}
export function graficoSvg(): string {
  const r = analisar(demoDados());
  const barras: Array<[string, number, string]> = [
    ["Valor em estoque (R$)", Math.round(r.valor_estoque_centavos / 100), "#ea580c"],
    ["Encomendas (R$)", Math.round(r.valor_encomendas_centavos / 100), "#f59e0b"],
    ["Visitantes esperados", r.visitantes_esperados, "#fdba74"],
  ];
  const max = Math.max(...barras.map((b) => b[1]), 1);
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 340">\n<rect width="720" height="340" fill="#160b06"/>\n<text x="36" y="48" font-family="sans-serif" font-size="26" font-weight="bold" fill="#fff">Artesanato em Rede — estoque, encomendas e feiras</text>\n`;
  barras.forEach(([rot, v, cor], i) => {
    const y = 96 + i * 76;
    s += `<text x="36" y="${y + 24}" font-family="sans-serif" font-size="18" fill="#fed7aa">${rot}</text>\n`;
    s += `<rect x="300" y="${y}" width="330" height="34" rx="17" fill="#431407"/>\n`;
    s += `<rect x="300" y="${y}" width="${Math.round(330 * v / max)}" height="34" rx="17" fill="${cor}"/>\n`;
    s += `<text x="642" y="${y + 24}" font-family="sans-serif" font-size="18" fill="#fff">${v}</text>\n`;
  });
  return s + "</svg>\n";
}
