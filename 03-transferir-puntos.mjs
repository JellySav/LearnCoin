// Paso 3 · Transferir puntos entre dos personas.
// Taller: transferir es mover saldo entre dos ATAs (no se mueve el token).
// Uso: node 03-transferir-puntos.mjs <WALLET_DESTINO> <CANTIDAD>
import { PublicKey } from "@solana/web3.js";
import { getOrCreateAssociatedTokenAccount, transfer } from "@solana/spl-token";
import { connection, cargarWallet, leerEstado } from "./lib.mjs";

const [destinoTxt, cantidadTxt] = process.argv.slice(2);
if (!destinoTxt || !cantidadTxt) throw new Error("Uso: node 03-transferir-puntos.mjs <WALLET_DESTINO> <CANTIDAD>");

const wallet = cargarWallet();
const mint = new PublicKey(leerEstado().mint);
const origen = await getOrCreateAssociatedTokenAccount(connection, wallet, mint, wallet.publicKey);
const destino = await getOrCreateAssociatedTokenAccount(connection, wallet, mint, new PublicKey(destinoTxt));

const firma = await transfer(connection, wallet, origen.address, destino.address, wallet, BigInt(cantidadTxt));
console.log(`${cantidadTxt} puntos enviados a ${destinoTxt}`);
console.log("firma:", firma);
