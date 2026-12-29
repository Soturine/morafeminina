/**
 * Fotos ilustrativas, de uso livre (CC0, StockSnap). Servem só para mostrar
 * como o site fica com boas fotos: NÃO são peças da loja. Troque cada uma pela
 * foto da peça de verdade. Autores em `public/fotos/CREDITOS.md`.
 */
export type DemoPhoto = { src: string; alt: string; focus: string };

const photo = (file: string, alt: string, focus = "50% 50%"): DemoPhoto => ({
  src: `/fotos/${file}.webp`,
  alt,
  focus,
});

export const demoPhotos = {
  arara: photo("arara", "Vestidos e blusas em cabides de madeira"),
  vestidoLongoClaro: photo("vestido-longo-claro", "Mulher com vestido longo claro de babados"),
  vestidoAzulFlorido: photo("vestido-azul-florido", "Vestido azul com flores miúdas"),
  vestidoVermelho: photo("vestido-vermelho", "Mulher com vestido vermelho ajustado", "4% 50%"),
  camisaAmarela: photo(
    "camisa-amarela",
    "Mulher com camisa amarela acetinada de gola ampla",
    "62% 40%",
  ),
  blusaFlorida: photo("blusa-florida", "Blusa florida sem manga com calça escura", "48% 50%"),
  tricoLaranja: photo("trico-laranja", "Mulher de cabelo cacheado com tricô laranja", "50% 40%"),
  saiaPlissadaVinho: photo(
    "saia-plissada-vinho",
    "Saia plissada vinho com bolsa listrada",
    "32% 50%",
  ),
  jardineiraJeans: photo(
    "jardineira-jeans",
    "Mulher com jardineira jeans e blusa listrada",
    "56% 40%",
  ),
  casacoRosa: photo("casaco-rosa", "Casaco longo rosa com calça jeans", "42% 50%"),
  bolsaDePalha: photo("bolsa-de-palha", "Bolsa de palha redonda com flores", "70% 50%"),
  bolsaFlorida: photo("bolsa-florida", "Bolsa preta florida ao lado de óculos de sol"),
  mochilaClara: photo("mochila-clara", "Mochila feminina clara", "22% 50%"),
  oculosDeSol: photo("oculos-de-sol", "Mulher com óculos de sol redondos", "42% 40%"),
} satisfies Record<string, DemoPhoto>;
