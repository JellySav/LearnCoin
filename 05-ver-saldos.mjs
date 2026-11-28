// Consultar los puntos de una wallet. Uso: node 05-ver-saldos.mjs [WALLET]
import { PublicKey } from "@solana/web3.js";
import { connection, cargarWallet, leerEstado } from "./lib.mjs";

const duenio = process.argv[2] ? new PublicKey(process.argv[2]) : cargarWallet().publicKey;
const mint = new PublicKey(leerEstado().mint);
const { value } = await connection.getParsedTokenAccountsByOwner(duenio, { mint });
const total = value.reduce((s, c) => s + (c.account.data.parsed.info.tokenAmount.uiAmount ?? 0), 0);
console.log(`${duenio.toBase58()} tiene ${total} puntos`);
