// lib.mjs · Conexión, wallet y estado compartido por todos los scripts.
// Taller02 · Día 2 · Tokens SPL
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import "dotenv/config";
import { Connection, Keypair, clusterApiUrl } from "@solana/web3.js";

// Devnet: aquí practicamos sin dinero real.
export const connection = new Connection(process.env.RPC_URL || clusterApiUrl("devnet"), "confirmed");

// Usa una wallet SOLO para devnet (nunca tu wallet principal).
export function cargarWallet() {
  const ruta = (process.env.KEYPAIR_PATH || path.join(os.homedir(), ".config", "solana", "id.json")).replace(/^~/, os.homedir());
  const secreto = Uint8Array.from(JSON.parse(fs.readFileSync(ruta, "utf-8")));
  return Keypair.fromSecretKey(secreto);
}

// learncoin.json guarda la dirección del mint (es pública, no es un secreto).
const ESTADO = new URL("./learncoin.json", import.meta.url);
export const leerEstado = () => (fs.existsSync(ESTADO) ? JSON.parse(fs.readFileSync(ESTADO, "utf-8")) : {});
export const guardarEstado = (e) => fs.writeFileSync(ESTADO, JSON.stringify(e, null, 2));
