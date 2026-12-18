# ARA 1869 · Bus Terminals Notebook

**English** · [Português](README.pt-BR.md) · [Español](README.es.md)

![ARA 1869 Bus Terminals Notebook demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1869 logo" width="96" align="left">

**Cada dársena, consigna y conexión — anotados antes de que cambie el panel.**

Evalúe un plan de parada en terminal de autobuses según tiempo de conexión, margen de llegada, horas de consigna, peso del equipaje y distancia entre dársenas; compare terminales ficticias y vea el costo de consigna y la antelación ideal. Todo funciona en su máquina: sin cuenta, sin telemetría, sin red externa, cero dependencias (solo biblioteca estándar).

<br clear="left">

![La página panel oscura premium.](assets/print.png)

## Qué hace

- Puntuación 0-100 con nivel (excelente / bueno / atención / arriesgado), puntos por componente, recomendaciones para componentes débiles y dos cifras clave derivadas.
- Página trilingüe — interfaz completa en inglés (predeterminado), portugués y español, selector EN/PT/ES visible, preferencia guardada en `localStorage`, diseño móvil seguro en los tres.
- UI: terminal bay numbers (accent `#facc15`), dark glass dashboard, big numbers, pills — its own layout, no shared skeleton.

- **Tiempo de conexión** (`connectionMin`, min, 5-300, 25 pts) — Busque 45–120 min entre autobuses.
- **Margen de llegada** (`bufferMin`, min, 0-180, 25 pts) — Llegue con al menos 60 min de antelación.
- **Horas de consigna** (`lockerHours`, h, 0-48, 15 pts) — Use la consigna hasta 8 h o divida el equipaje.
- **Peso del equipaje** (`luggageKg`, kg, 0-60, 15 pts) — Aligere el equipaje a menos de 10 kg si es posible.
- **Distancia entre dársenas** (`walkMeters`, m, 0-3000, 20 pts) — Elija dársenas a menos de 200 m entre sí.

![Puntuaciones de la demo, generadas por el propio agente (comando `grafico`, determinista byte a byte).](assets/grafico.svg)

## Ejemplo real (demo determinista)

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

Analice sus propios valores desde un archivo JSON (vea `exemplo/entrada.json`):

```console
./bin/ara1869 plan exemplo/entrada.json
```

## Cómo ejecutar

```console
./bin/ara1869 serve
```

Luego abra http://127.0.0.1:18690 — TypeScript, standard library only, zero dependencies.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1869","porta":18690}`
- `GET /api/demo` → fictional demo items, scores and summary (deterministic, offline).
- `POST /api/plan` → JSON with the fields above; returns score, band, components, recommendations and derived numbers. Invalid values return `400` with an error code.

## Pruebas

```console
make check
```

## Privacidad

Todo funciona en su máquina: sin cuenta, sin telemetría, sin red externa, cero dependencias (solo biblioteca estándar). The server binds only to `127.0.0.1:18690`.

## Límites honestos

Horarios, dársenas y precios de consigna cambian sin aviso — confirme siempre en el panel oficial de la terminal y en los canales del operador antes de viajar.

## Licencia

MIT — vea [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
