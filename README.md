# ARA 264 · Artesanato em Rede

![demo](assets/demo.gif)

![logo](assets/logo.svg)

**Feito à mão, vendido em rede.**

Organiza artesanato coletivo: feiras e bancas, peças por técnica com preço e estoque, encomendas coletivas com prazo e alerta de produção quando o pedido passa do estoque — tudo local, sem marketplace nem nuvem.

> Local e privado: roda só em `127.0.0.1:2640`, sem rede externa, sem CDN, sem telemetria e sem dependências além da biblioteca padrão. Comunicação externa só aconteceria com endereço/credencial que o próprio usuário indicar; por padrão tudo é simulação/organização local determinística offline, e segredos que aparecerem na entrada são mascarados na saída.

> Ressalva: valores são de organização interna da rede; não emite nota fiscal nem substitui orientação contábil/fiscal.

## O que faz

- Núcleo de organização/cálculo do domínio, testável e determinístico (data de referência fixa na demo: 2026-12-16).
- CLI com `demo`, comando principal sobre JSON, `grafico`, `serve` e `--version`.
- API JSON local e página web com identidade visual própria.
- Gráfico SVG gerado pelo próprio código (byte a byte determinístico; `make check` confere com `diff`).

## Demo (saída real conferida)

```console
$ ./bin/ara264 demo
🧶 Rede Mãos da Terra — feiras, técnicas e encomendas
Feiras: 2 · bancas: 30 · visitantes esperados: 1550
Peças: 5 em 5 técnicas (biojoia, cerâmica, crochê, tecelagem, trançado) · estoque: 68 un. (R$ 3796,00)
Encomendas coletivas: 3 (R$ 1086,00)
  ⚠ estoque baixo: Tapete de tear (3 un.)
  ⚠ estoque baixo: Cesto de palha (2 un.)
  ⚠ encomenda urgente: 2x Tapete de tear em 5 dia(s)
  ⚠ encomenda urgente: 4x Cesto de palha em 3 dia(s)
  ⚠ encomenda maior que o estoque: Cesto de palha pede 4, há 2 — produzir 2
  token de contato (mascarado): se***4
```

## Print

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

```bash
# Node 22+ (type stripping nativo), zero dependências
./bin/ara264 demo
./bin/ara264 organizar exemplo/rede-exemplo.json
./bin/ara264 grafico assets/grafico.svg
./bin/ara264 serve   # http://127.0.0.1:2640
make test
make check
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara264","porta":2640}`
- `GET /api/demo` → dados fictícios + resultado
- `POST /api/organizar` → JSON da rede → análise

## Testes

`make test` roda a suíte do núcleo, da demo/gráfico determinísticos, do mascaramento de segredo e do servidor (health/demo/POST/página). `make check` repete em espírito a conferência de pasta limpa: testes + gráfico com `diff` + demo + comando principal no exemplo.

## Privacidade

Nenhum dado sai da máquina. Nomes e dados da demo/exemplo são fictícios. Tokens/segredos presentes na entrada nunca são ecoados por inteiro.

## Licença

MIT © 2026 allyxzs. Veja `LICENSE`.
