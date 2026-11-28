// Paso 2 · Emitir puntos a una persona del equipo.
// Taller: el saldo vive en una Token Account; la ATA es la dirección estándar (wallet + mint).
// Uso: node 02-otorgar-puntos.mjs <CANTIDAD> [WALLET_DESTINO]
import { PublicKey } from "@solana/web3.js";
import { getOrCreateAssociatedTokenAccount, mintTo } from "@solana/spl-token";
import { connection, cargarWallet, leerEstado } from "./lib.mjs";

const [cantidadTxt, destinoTxt] = process.argv.slice(2);
if (!cantidadTxt) throw new Error("Uso: node 02-otorgar-puntos.mjs <CANTIDAD> [WALLET_DESTINO]");

const wallet = cargarWallet();
const mint = new PublicKey(leerEstado().mint);
const duenio = destinoTxt ? new PublicKey(destinoTxt) : wallet.publicKey;

// Crea la ATA de la persona si todavía no existe.
const ata = await getOrCreateAssociatedTokenAccount(connection, wallet, mint, duenio);

// Solo la Mint Authority puede emitir: aquí es la gobernanza del equipo.
const firma = await mintTo(connection, wallet, mint, ata.address, wallet, BigInt(cantidadTxt));
console.log(`${cantidadTxt} puntos para ${duenio.toBase58()}`);
console.log("ATA:", ata.address.toBase58(), "| firma:", firma);
