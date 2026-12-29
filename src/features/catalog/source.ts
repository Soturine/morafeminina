/**
 * De onde vêm as peças. `VITE_MORA_URL` é o endereço da vitrine da loja no Mora
 * Core, por exemplo https://loja.exemplo.com.br. Vazio, o site mostra os exemplos.
 */
export const MORA_URL = (import.meta.env["VITE_MORA_URL"] as string | undefined)?.trim() ?? "";
export const connected = MORA_URL !== "";
