# LearnCoin

> Taller02 - Dia 2 Tokens SPL - Puntos de aprendizaje con tokens

Un token SPL de puntos de aprendizaje para reconocer el avance y el liderazgo dentro de un equipo, creado y transferido en Solana Devnet.

## Taller de origen
**Taller 02 · Día 2: Tokens SPL** · Solana Engineering Track (WayLearn × Solana Foundation).
Guía del taller: https://waylearn.gitbook.io/solana-engineering-track-advanced/talleres/taller-2-tokens-spl-y-token-extensions-cashback-para-el-registro-de-ventas

## Lo visto en el taller y cómo lo uso aquí
| Visto en el taller | Cómo lo uso en este proyecto | Dónde |
|---|---|---|
| Mint: define el token | `createMint` con 0 decimales y Freeze Authority nula | `01-crear-token.mjs` |
| Token Account y ATA | `getOrCreateAssociatedTokenAccount` crea la cuenta de cada persona | `02-otorgar-puntos.mjs` |
| Decimales y suministro | Con 0 decimales, 1 unidad = 1 punto | `01-crear-token.mjs` |
| Mint Authority y Freeze Authority | Solo la autoridad emite puntos; `setAuthority` cierra la emisión | `04-cerrar-emision.mjs` |
| Transferir activos | `transfer` mueve saldo entre dos ATAs | `03-transferir-puntos.mjs` |

## Del taller a la idea
En el taller creamos y transferimos tokens. Aquí los uso para hacer visible el aprendizaje y el liderazgo: cada hito del equipo se reconoce con puntos. Quién tiene la Mint Authority es una decisión de gobernanza: quien lidera el equipo decide cuándo se otorgan.

## Requisitos
- Node.js 18+
- Solana CLI
- Una wallet SOLO para devnet: `solana-keygen new --outfile ~/.config/solana/devnet.json`
- SOL de devnet: `solana airdrop 2 --url devnet`

## Paso a paso
1. **Instalar dependencias**
   ```bash
   npm install
   ```
2. **Configurar el entorno**
   ```bash
   cp .env.example .env
   # KEYPAIR_PATH apunta a tu wallet de devnet
   ```
3. **Crear el token**
   ```bash
   npm run crear
   ```
4. **Otorgar puntos**
   ```bash
   npm run otorgar -- 10
   # o a otra persona: npm run otorgar -- 10 <WALLET>
   ```
5. **Transferir puntos**
   ```bash
   npm run transferir -- <WALLET_DESTINO> 3
   ```
6. **Ver saldos**
   ```bash
   npm run saldos -- <WALLET>
   ```
7. **(Opcional) Cerrar la emisión**
   ```bash
   npm run cerrar
   ```

## Estructura
```
lib.mjs                   # conexión, wallet y estado
01-crear-token.mjs         # mint
02-otorgar-puntos.mjs      # mintTo + ATA
03-transferir-puntos.mjs   # transfer
04-cerrar-emision.mjs      # Mint Authority = null
05-ver-saldos.mjs
```

## Resultado
- Captura o demo: _agrega aquí tu captura_
- Transacciones o direcciones en el explorador (devnet): _agrega aquí los enlaces_
- Qué funcionó: _…_
- Qué sigue: Probar Token Extensions (visto en el taller) y definir reglas de cuándo se otorgan puntos.

## Preguntas para revisar (taller ↔ proyecto)
- [ ] ¿Dónde vive el saldo de una persona: en su wallet o en su ATA?
- [ ] ¿Qué pasa con el suministro si cierro la emisión?
- [ ] ¿Por qué conviene Freeze Authority nula para puntos?
- [ ] Probado en Devnet de principio a fin

## Notas
- Solo Devnet: no uses claves ni fondos reales. Nunca subas tu `keypair` ni tu `.env` (están en `.gitignore`).
- Las versiones de paquetes y comandos se escribieron a partir del temario del taller; si algo cambió, revisa la guía y ajusta.
- Proyecto de aprendizaje: JavaScript (Node).
