// Paso 4 (opcional) · Cerrar la emisión: nadie podrá crear más puntos.
// Taller: Mint Authority. Si se pone en null, el suministro queda fijo para siempre.
import { PublicKey } from "@solana/web3.js";
import { AuthorityType, setAuthority } from "@solana/spl-token";
import { connection, cargarWallet, leerEstado } from "./lib.mjs";

const wallet = cargarWallet();
const mint = new PublicKey(leerEstado().mint);
const firma = await setAuthority(connection, wallet, mint, wallet.publicKey, AuthorityType.MintTokens, null);
console.log("Emisión cerrada. firma:", firma);
