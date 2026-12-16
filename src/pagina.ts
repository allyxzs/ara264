
export const PAGINA = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 264 · Artesanato em Rede</title><style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:#160b06;color:#fff7ed}
main{max-width:1120px;margin:auto;padding:42px 28px}.pill{display:inline-block;padding:7px 14px;border:1px solid #ea580c88;border-radius:99px;color:#fdba74}
h1{font-size:54px;margin:14px 0 4px}.sub{color:#e7d8cc}
.pecas{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:26px 0}
.peca{border-radius:22px;padding:20px;border:1px solid #ffffff26;background:linear-gradient(155deg,#431407cc,#1c0a04)}
.peca b{font-size:20px}.tag{background:#9a3412;border-radius:99px;padding:3px 10px;font-size:13px}
.card{background:#ffffff0d;border:1px solid #ffffff22;border-radius:24px;padding:22px}
.grande{font-size:58px;font-weight:800;color:#fb923c}
@media(max-width:800px){.pecas{grid-template-columns:1fr}h1{font-size:38px}}
</style></head><body><main>
<span class="pill">ARA 264 · 127.0.0.1:2640 · local</span>
<h1>Artesanato em Rede</h1><p class="sub">Feiras, técnicas e encomendas coletivas — peças, estoque e prazos.</p>
<div class="pecas" id="pecas"></div>
<section class="card"><div class="grande" id="valor">—</div>
<p>em encomendas coletivas · feiras: <b id="feiras"></b> · bancas: <b id="bancas"></b></p>
<h2>Encomendas</h2><ul id="encomendas"></ul><ul id="avisos"></ul></section>
</main><script>
fetch('/api/demo').then(r=>r.json()).then(d=>{
 pecas.innerHTML=d.dados.pecas.map(p=>'<article class="peca"><span class="tag">'+p.tecnica+'</span><p><b>'+p.nome+'</b></p><p>R$ '+(p.preco_centavos/100).toFixed(2).replace('.',',')+' · estoque '+p.estoque+'</p></article>').join('');
 valor.textContent='R$ '+(d.resultado.valor_encomendas_centavos/100).toFixed(2).replace('.',',');
 feiras.textContent=d.resultado.feiras;bancas.textContent=d.resultado.bancas;
 encomendas.innerHTML=d.dados.encomendas.map(e=>'<li>'+e.quantidade+'x '+e.peca+' — prazo '+e.prazo_dias+' dia(s) · '+e.cliente+'</li>').join('');
 avisos.innerHTML=d.resultado.avisos.map(a=>'<li>⚠ '+a+'</li>').join('');
});
</script></body></html>`;
