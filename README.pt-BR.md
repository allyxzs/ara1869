# ARA 1869 · Bus Terminals Notebook

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1869 Bus Terminals Notebook demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1869 logo" width="96" align="left">

**Cada plataforma, guarda-volumes e conexão — anotados antes de o painel virar.**

Avalie um plano de parada em terminal rodoviário a partir de tempo de conexão, margem de chegada, horas de guarda-volumes, peso da bagagem e distância entre plataformas; compare terminais fictícios e veja custo do guarda-volumes e antecedência ideal. Tudo roda na sua máquina: sem conta, sem telemetria, sem rede externa, zero dependências (só biblioteca padrão).

<br clear="left">

![A página dashboard escura premium.](assets/print.png)

## O que faz

- Pontuação 0-100 com faixa (excelente / bom / atenção / arriscado), pontos por componente, recomendações para componentes fracos e dois números-chave derivados.
- Página trilíngue — interface completa em inglês (padrão), português e espanhol, seletor EN/PT/ES visível, preferência salva em `localStorage`, layout mobile seguro nos três.
- UI: terminal bay numbers (accent `#facc15`), dark glass dashboard, big numbers, pills — its own layout, no shared skeleton.

- **Tempo de conexão** (`connectionMin`, min, 5-300, 25 pts) — Busque 45–120 min entre ônibus.
- **Margem de chegada** (`bufferMin`, min, 0-180, 25 pts) — Chegue com pelo menos 60 min de antecedência.
- **Horas de guarda-volumes** (`lockerHours`, h, 0-48, 15 pts) — Use o guarda-volumes por até 8 h ou divida as malas.
- **Peso da bagagem** (`luggageKg`, kg, 0-60, 15 pts) — Alivie as malas para menos de 10 kg se possível.
- **Distância entre plataformas** (`walkMeters`, m, 0-3000, 20 pts) — Escolha plataformas a até 200 m uma da outra.

![Pontuações da demo, geradas pelo próprio agente (comando `grafico`, determinístico byte a byte).](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1869 demo
ARA 1869 Bus Terminals Notebook — demo (fictional data, 2026-12-18)
Items: 6 · Average: 77.31/100 · Best: Harbor Link (100) · Worst: Old Town (42.31)
Bands: excellent 3 · good 0 · watch 2 · risky 1
  Aurora Central — 90.36 excellent
  Northgate — 69.93 watch
  Harbor Link — 100 excellent
  Old Town — 42.31 risky
  Airport Coach — 92.25 excellent
  Riverside — 69 watch
Recommendations for worst: bufferMin, luggageKg, walkMeters
```

Analise seus próprios valores a partir de um arquivo JSON (veja `exemplo/entrada.json`):

```console
./bin/ara1869 plan exemplo/entrada.json
```

## Como rodar

```console
./bin/ara1869 serve
```

Depois abra http://127.0.0.1:18690 — TypeScript, standard library only, zero dependencies.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1869","porta":18690}`
- `GET /api/demo` → fictional demo items, scores and summary (deterministic, offline).
- `POST /api/plan` → JSON with the fields above; returns score, band, components, recommendations and derived numbers. Invalid values return `400` with an error code.

## Testes

```console
make check
```

## Privacidade

Tudo roda na sua máquina: sem conta, sem telemetria, sem rede externa, zero dependências (só biblioteca padrão). The server binds only to `127.0.0.1:18690`.

## Limites honestos

Horários, plataformas e preços de guarda-volumes mudam sem aviso — confirme sempre no painel oficial do terminal e nos canais da operadora antes de viajar.

## Licença

MIT — veja [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
