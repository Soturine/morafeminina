# Mora Moda Feminina e Infantil

**[Abrir o site de demonstração](https://soturine.github.io/morafeminina/)**

![Passeio pelo site no computador](docs/imagens/computador.gif)

<p align="center">
  <img src="docs/imagens/celular.gif" width="140" align="top" alt="Passeio pelo site no celular">
  <img src="docs/imagens/celular-inicio.jpg" width="140" align="top" alt="Início, no celular">
  <img src="docs/imagens/celular-peca.jpg" width="140" align="top" alt="Uma peça, no celular">
  <img src="docs/imagens/celular-loja.jpg" width="140" align="top" alt="A loja, no celular">
</p>

<details>
<summary>Mais telas no computador</summary>

![Início](docs/imagens/computador-inicio.jpg)

![Moda feminina](docs/imagens/computador-feminino.jpg)

![Moda infantil](docs/imagens/computador-infantil.jpg)

![A loja](docs/imagens/computador-loja.jpg)

</details>

> Demonstração: peças, preços e parte das fotos são exemplos. O botão do WhatsApp abre uma conversa de verdade com a loja.

Site da loja: a pessoa escolhe as peças, diz o tamanho e manda tudo em uma mensagem de WhatsApp. Não há pagamento no site.

## Rodar

```bash
npm install
npm run dev
```

`npm run dev` abre o site no computador. Antes de enviar uma mudança, rode `npm test`, que confere sacola, filtros e leitura do estoque, `npm run lint` e `npm run build`.

## De onde vêm as peças

O site tem dois modos, e quem escolhe é a variável `VITE_MORA_URL`:

- **Vazia, como hoje:** aparecem as peças de exemplo de `src/data/products.ts`.
- **Com o endereço da vitrine da loja no Mora Core:** aparecem as peças do estoque da loja.

Para ligar, copie `.env.example` para `.env.local`, preencha o endereço e rode de novo. No Lovable, a variável entra na configuração do projeto. O endereço é público, não é senha.

O que muda na tela:

- Só aparece peça publicada no Mora, com foto aprovada e com pelo menos uma opção no estoque da loja.
- Só dá para escolher tamanho e cor que existem agora. Vendeu a última, no balcão ou no site, a peça some; entrou mais, ela volta.
- Preço, foto principal, "novo" e "mais vendidas" vêm do Mora. O site não calcula nada e não recebe a quantidade em estoque.
- Se o Mora não responder, o site avisa e mostra o WhatsApp. **Peça de exemplo nunca entra no lugar.**

A leitura pode ter até cerca de dois minutos. Por isso a loja ainda confirma pelo WhatsApp antes de separar: a sacola não reserva peça.

**Categorias.** No Mora, a categoria de cima diz o departamento e a de baixo diz o tipo, como "Feminino" e dentro dela "Vestidos". Os departamentos que este site conhece são Feminino, Juvenil, Infantil, Bebê, Enxoval, Acessórios e Higiene & Cuidados. Peça de outro departamento aparece só em "Todas as peças".

**Situação.** A ligação foi testada no computador, com um Mora de teste e estoque inventado. Para funcionar na internet, o Mora precisa estar em um servidor com endereço próprio, o que ainda não existe. Até lá, o site publicado mostra os exemplos.

## Peças de exemplo

- **Trocar uma foto:** ponha o arquivo em `public/fotos/` e aponte `image: "/fotos/arquivo.webp"` na peça. `focus` diz que parte não pode ser cortada, como `"30% 50%"`.
- **Peça sem foto não aparece.** As 51 fotos que vinham do Google Maps pararam de abrir e foram retiradas. As peças continuam em `src/data/products.ts` e voltam quando ganharem `image`.
- **As fotos de `src/data/demo-photos.ts` são ilustrativas**, de uso livre ([autores](public/fotos/CREDITOS.md)). Não são peças da loja.
- **Preços são exemplos.** Desconto e parcelamento só aparecem com preço confirmado pela loja.

## Onde mexer

- **Telefone, endereço e horário:** [site.ts](src/data/site.ts)
- **Cores e letras:** [styles.css](src/styles.css). O roxo e o rosa são os do cartão da loja.
- **Leitura do estoque:** [mora-catalog.ts](src/infrastructure/catalog/mora-catalog.ts)
- **Regras para quem programa:** [AGENTS.md](AGENTS.md)

## Publicar

- **Lovable:** o que entra na `main` chega lá; falta apertar Publish.
- **GitHub Pages:** `npm run pagina` monta a demonstração em `pagina/`, e o conteúdo vai para a branch `pagina`. Ela pede para não aparecer no Google.

O texto que deu origem ao site está em [docs/pedido-original.md](docs/pedido-original.md).
