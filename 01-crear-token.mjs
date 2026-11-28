// Paso 1 · Crear el mint de LearnCoin.
// Taller: el Mint define el token (decimales, suministro y authorities).
import { createMint } from "@solana/spl-token";
import { connection, cargarWallet, guardarEstado } from "./lib.mjs";

const wallet = cargarWallet();
const DECIMALES = 0; // un punto de aprendizaje no se fracciona

// createMint(conexión, quien paga, Mint Authority, Freeze Authority, decimales)
// Freeze Authority = null: nadie podrá congelar cuentas de puntos.
const mint = await createMint(connection, wallet, wallet.publicKey, null, DECIMALES);

guardarEstado({ mint: mint.toBase58(), decimales: DECIMALES });
console.log("Mint creado:", mint.toBase58());
console.log("Mint Authority:", wallet.publicKey.toBase58());
