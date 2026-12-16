
import { readFileSync } from "node:fs";
import { analisar, demoDados, graficoSvg, imprimir, type Rede } from "./nucleo.ts";
import { serve } from "./servidor.ts";
const a = process.argv.slice(2);
switch (a[0]) {
  case undefined: case "-h": case "--help":
    console.log("Uso: ara264 demo | organizar <arquivo.json> | grafico | serve | --version"); break;
  case "--version": console.log("ara264 1.0.0"); break;
  case "demo": imprimir(analisar(demoDados())); break;
  case "organizar":
    if (!a[1]) { console.error("informe o arquivo JSON"); process.exit(2); }
    imprimir(analisar(JSON.parse(readFileSync(a[1], "utf-8")) as Rede)); break;
  case "grafico": process.stdout.write(graficoSvg()); break;
  case "serve": serve(); break;
  default: console.error(`comando desconhecido: ${a[0]}`); process.exit(2);
}
