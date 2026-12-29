# Moda Local Chic

**[Abrir o site de demonstração](https://soturine.github.io/morafeminina/)**

![Passeio pelo site no computador](docs/imagens/computador.gif)

<table>
  <tr>
    <td><img src="docs/imagens/celular.gif" width="230" alt="Passeio pelo site no celular"></td>
    <td><img src="docs/imagens/celular-inicio.jpg" width="230" alt="Início, no celular"></td>
    <td><img src="docs/imagens/celular-peca.jpg" width="230" alt="Uma peça, no celular"></td>
    <td><img src="docs/imagens/celular-loja.jpg" width="230" alt="A loja, no celular"></td>
  </tr>
</table>

<details>
<summary>Mais telas no computador</summary>

![Início](docs/imagens/computador-inicio.jpg)

![Moda feminina](docs/imagens/computador-feminino.jpg)

![Moda infantil](docs/imagens/computador-infantil.jpg)

![A loja](docs/imagens/computador-loja.jpg)

</details>

> Demonstração: peças, preços e parte das fotos são exemplos. O botão do WhatsApp abre uma conversa de verdade com a loja.

## Como o site está hoje (dezembro de 2026)

O texto abaixo desta seção é o pedido original do site. O que vale agora:

- **Comprar é um caminho só:** escolher o tamanho, pôr na sacola e mandar tudo em uma mensagem de WhatsApp. Não há pagamento no site.
- **Peça sem foto não aparece.** As 51 fotos que vinham do Google Maps pararam de abrir e foram retiradas. As peças continuam em `src/data/products.ts` e voltam sozinhas quando ganharem `image`.
- **Para trocar uma foto:** ponha o arquivo em `public/fotos/` e aponte `image: "/fotos/arquivo.webp"` na peça. `focus` diz que parte não pode ser cortada, como `"30% 50%"`.
- **As fotos de `src/data/demo-photos.ts` são ilustrativas**, de uso livre ([autores](public/fotos/CREDITOS.md)). Não são peças da loja.
- **Preços são exemplos.** Desconto e parcelamento só aparecem com preço confirmado pela loja.
- **Cores e letras** ficam em `src/styles.css`. O roxo e o rosa são os do cartão da loja.
- **Conferir:** `npm test`, `npm run lint` e `npm run build`.


Crie um site completo, moderno, profissional e responsivo para uma loja física chamada Moda Moda Feminina, localizada em Jacareí - SP.

Quero um resultado que pareça ter sido desenvolvido por uma agência profissional de moda, e não um template genérico ou um site com aparência de projeto gerado por IA.

1. Objetivo do site

O site deve funcionar principalmente como:

vitrine digital da loja;

apresentação da marca;

catálogo de produtos e categorias;

geração de contatos pelo WhatsApp;

divulgação da localização física;

divulgação de retirada e entrega;

fortalecimento da presença da empresa no Google;

prova social por meio das avaliações dos clientes;

canal para futuras campanhas, coleções e promoções.

Não implementar checkout ou pagamento online nesta primeira versão.

Os produtos devem direcionar o cliente para o WhatsApp, permitindo perguntar sobre preço, tamanho, disponibilidade, cores e entrega.

O site deve ser estruturado de forma que um e-commerce possa ser adicionado no futuro sem precisar reconstruir toda a aplicação.

2. Informações reais da empresa

Nome: Moda Moda Feminina

Segmentos:

Moda feminina

Moda infantil

Endereço:
R. Santo Ivo, 504 - Cidade Salvador
Jacareí - SP
CEP 12312-190

Telefone / WhatsApp:
(12) 98145-3977

Serviços disponíveis:

Compras na loja

Retirada na loja

Entrega

Avaliação atual informada:
5,0 estrelas no Google
8 avaliações

Facebook:
A empresa possui página no Facebook.

Não invente Instagram, TikTok, e-mail ou outras redes sociais que não tenham sido fornecidas.

3. Posicionamento da marca

A marca deve transmitir:

moda acessível;

elegância;

variedade;

qualidade;

proximidade;

atendimento humano;

confiança;

bom custo-benefício;

ambiente familiar.

O público inclui principalmente:

mulheres;

mães;

famílias;

clientes procurando moda feminina;

clientes procurando roupas infantis;

moradores de Jacareí e região.

Não quero uma estética excessivamente infantil, mesmo que a loja venda moda infantil.

A identidade principal deve parecer uma boutique feminina moderna e acessível, com a moda infantil aparecendo como uma das categorias da loja.

4. Direção visual

Crie uma identidade visual sofisticada, feminina e contemporânea.

Evite:

excesso de rosa;

rosa choque;

aparência infantil;

excesso de flores;

fontes cursivas difíceis de ler;

gradientes genéricos;

elementos visuais clichês;

excesso de animações;

cards demais;

aparência de marketplace;

aparência de template pronto.

Prefira uma composição editorial inspirada em lojas de moda contemporâneas.

Sugestão de linguagem visual:

fundo claro;

off-white;

tons neutros;

bege;

areia;

detalhes em rosé queimado ou terracota suave;

preto ou grafite para tipografia;

bastante espaço em branco;

fotografias grandes;

tipografia elegante e muito legível.

Use no máximo 1 ou 2 famílias tipográficas.

A interface deve ter excelente contraste e acessibilidade.

5. Homepage

Crie uma homepage forte e visual.

Header

Header limpo contendo:

logotipo textual "Moda Moda";

Início;

Feminino;

Infantil;

Novidades;

Sobre;

Localização;

botão destacado "Falar no WhatsApp".

No mobile, usar menu hambúrguer acessível.

O header pode ficar discretamente fixo ao rolar a página.

Hero

Criar um hero elegante de moda.

Título sugerido:

Moda para viver todos os seus momentos.

Subtítulo:

Moda feminina e infantil com variedade, qualidade e preços que combinam com você.

CTAs:

Ver coleção

e

Falar no WhatsApp

Adicionar uma pequena indicação:

Loja física em Jacareí - SP

A fotografia deve ser o principal elemento visual da seção.

Não utilizar imagem excessivamente genérica de banco de imagens caso não existam fotos reais. Criar estrutura preparada para substituir facilmente a imagem posteriormente.

6. Categorias principais

Criar uma seção visual chamada:

Encontre seu estilo

Mostrar categorias como:

Moda Feminina

Roupas para diferentes estilos, momentos e ocasiões.

Moda Infantil

Peças bonitas, confortáveis e pensadas para acompanhar cada fase.

Novidades

Os últimos produtos que chegaram à loja.

Ofertas

Seleção de oportunidades e preços especiais.

Cada categoria deve possuir uma imagem grande e CTA discreto:

Ver peças

7. Produtos em destaque

Criar uma seção:

Destaques da loja

Usar cards de produtos sofisticados e minimalistas.

Cada produto pode mostrar:

fotografia;

nome;

categoria;

preço, apenas quando cadastrado;

tamanhos disponíveis, quando cadastrados;

badge opcional como "Novidade" ou "Oferta";

botão "Tenho interesse".

Ao clicar em "Tenho interesse", abrir WhatsApp com mensagem pré-preenchida, por exemplo:

"Olá! Vi a peça [NOME DO PRODUTO] no site da Moda Moda e gostaria de saber mais sobre tamanhos, cores e disponibilidade."

Não inventar produtos reais que a loja não forneceu.

Na versão inicial, criar produtos demonstrativos claramente fáceis de substituir no código/dados posteriormente.

Centralizar os dados dos produtos em uma estrutura simples e reutilizável para evitar textos duplicados espalhados pela aplicação.

8. Seção de diferenciais

Criar uma seção visual com três ou quatro diferenciais:

Variedade
Moda feminina e infantil em um só lugar.

Bom custo-benefício
Peças bonitas e de qualidade com preços acessíveis.

Atendimento próximo
Atendimento pessoal para ajudar cada cliente a encontrar o que procura.

Compre como preferir
Compre na loja, retire seu pedido ou consulte possibilidade de entrega.

Utilizar ícones minimalistas.

9. Avaliações dos clientes

Criar uma seção:

Quem compra, recomenda

Destacar:

5,0 ★
8 avaliações no Google

Usar alguns depoimentos reais fornecidos:

"Loja muito completa, tudo lindo e ótimos preços."

"Muita variedade e ótimo preço também, estou muito satisfeita."

"Muito linda essa loja, tem bastante coisas baratas."

"Foi ótima experiência. Consegui comprar o que estava procurando com ótimo preço e atendimento."

"Maravilhosas roupas, qualidade ótima, atendimento excelente."

Não inventar número maior de avaliações.

Não modificar a nota 5,0 informada.

Adicionar CTA discreto:

Ver avaliações no Google

Deixar o link configurável para que eu possa posteriormente inserir a URL oficial do perfil do Google Maps.

10. Seção "Sobre a Moda Moda"

Criar uma seção institucional curta e humana.

Sugestão de conteúdo:

Moda para todas as fases

A Moda Moda nasceu para oferecer variedade, qualidade e preços acessíveis para mulheres e famílias de Jacareí. Em nossa loja você encontra opções de moda feminina e infantil para diferentes estilos e momentos, sempre com atendimento próximo e atenção a cada cliente.

Não inventar:

ano de fundação;

número de funcionários;

história familiar;

missão histórica;

prêmios;

quantidade de produtos;

marcas comercializadas.

Caso essas informações sejam necessárias, deixar campos preparados para serem adicionados posteriormente.

11. Loja física

Criar uma seção importante chamada:

Venha conhecer a Moda Moda

Mostrar:

R. Santo Ivo, 504 - Cidade Salvador
Jacareí - SP
CEP 12312-190

Adicionar:

mapa;

botão "Como chegar";

botão "Falar no WhatsApp";

indicação de compra presencial;

retirada;

entrega.

Não inventar horários de funcionamento.

Criar a seção de horários de forma que os horários reais possam ser cadastrados posteriormente.

Se não houver os horários completos disponíveis, mostrar:

Consulte nosso horário pelo WhatsApp

em vez de inventar horários.

12. WhatsApp

O WhatsApp é uma das principais conversões do site.

Telefone:

+55 12 98145-3977

Criar:

CTA no hero;

CTA nos produtos;

CTA na seção de localização;

botão flutuante discreto de WhatsApp;

CTA no mobile.

Mensagem inicial padrão:

"Olá! Vim pelo site da Moda Moda e gostaria de conhecer as opções disponíveis."

Utilizar URL oficial wa.me corretamente formatada.

Não abrir automaticamente nenhuma janela.

13. Página / catálogo Feminino

Criar uma rota:

/feminino

Layout de catálogo elegante.

Permitir futuramente categorias como:

vestidos;

blusas;

conjuntos;

calças;

shorts;

saias;

moda casual;

outras categorias cadastradas.

Não assumir que todas essas categorias já existem na loja.

Os filtros devem aparecer apenas quando existirem produtos correspondentes.

Preparar filtros por:

categoria;

tamanho;

faixa de preço;

novidades.

Adicionar busca por nome.

14. Página / catálogo Infantil

Criar:

/infantil

Mesma linguagem visual do feminino, sem transformar todo o site em algo infantil.

Preparar filtros por:

categoria;

tamanho;

faixa etária;

preço;

novidades.

Não inventar marcas.

15. Página Novidades

Criar:

/novidades

Exibir os produtos cadastrados como novos.

Essa página deve ser automaticamente alimentada pela mesma fonte de dados do catálogo.

Não duplicar manualmente produtos.

16. Página Sobre

Criar:

/sobre

Conteúdo curto e visual sobre a empresa.

Usar espaço para fotos reais:

fachada;

interior da loja;

equipe;

produtos.

Se essas fotos ainda não estiverem disponíveis, criar placeholders elegantes e fáceis de substituir.

17. Página Contato / Localização

Criar:

/contato

Mostrar:

Endereço

R. Santo Ivo, 504 - Cidade Salvador, Jacareí - SP, 12312-190

WhatsApp

(12) 98145-3977

Opções de compra

Na loja

Retirada

Entrega

Mapa

Como chegar

Não criar formulário de contato desnecessário se o WhatsApp já resolver o principal fluxo de atendimento.

18. Footer

Footer elegante contendo:

Moda Moda Feminina

Links:

Início

Feminino

Infantil

Novidades

Sobre

Localização

WhatsApp

Facebook

Informações:

R. Santo Ivo, 504 - Cidade Salvador
Jacareí - SP

(12) 98145-3977

Adicionar:

© [ano atual] Moda Moda Feminina. Todos os direitos reservados.

Não utilizar frases como "feito com Lovable".

19. SEO local

O projeto deve possuir SEO técnico e local bem implementado.

Preparar:

title único por página;

meta description;

Open Graph;

canonical URLs;

robots.txt;

sitemap.xml;

favicon configurável;

headings semânticos;

URLs amigáveis.

Homepage sugerida:

Title

Moda Moda Feminina | Moda Feminina e Infantil em Jacareí

Description

Moda feminina e infantil em Jacareí com variedade, qualidade e ótimos preços. Compre na loja, consulte retirada ou entrega e fale conosco pelo WhatsApp.

Utilizar conteúdo natural e evitar keyword stuffing.

Priorizar termos relacionados a:

moda feminina em Jacareí;

loja de roupas em Jacareí;

roupa feminina Jacareí;

moda infantil Jacareí;

loja feminina Jacareí.

20. Dados estruturados

Implementar Schema.org apropriado para negócio local, preferencialmente usando:

ClothingStore;

LocalBusiness quando necessário;

PostalAddress;

AggregateRating apenas se os dados puderem ser apresentados corretamente e corresponderem às informações reais.

Dados conhecidos:

Nome: Moda Moda Feminina

Endereço:
R. Santo Ivo, 504
Cidade Salvador
Jacareí
SP
12312-190
Brasil

Telefone:
+55 12 98145-3977

Não adicionar informações desconhecidas ao structured data.

21. Performance

O site deve ser rápido especialmente no celular.

Aplicar:

lazy loading de imagens;

imagens responsivas;

formatos modernos quando possível;

dimensionamento correto;

evitar bibliotecas desnecessariamente grandes;

evitar JavaScript excessivo;

evitar animações pesadas;

evitar vídeos automáticos;

prevenir layout shift;

carregar fontes de maneira eficiente.

Buscar boas métricas de Core Web Vitals.

22. Acessibilidade

Seguir boas práticas WCAG.

Garantir:

contraste adequado;

navegação por teclado;

foco visível;

HTML semântico;

labels;

atributos ARIA apenas quando necessários;

alt text nas imagens;

botões com nomes claros;

tamanho confortável de elementos tocáveis no mobile;

suporte a prefers-reduced-motion.

Não substituir elementos HTML nativos por componentes JavaScript sem necessidade.

23. Responsividade

Projetar mobile-first.

O site precisa funcionar muito bem em:

smartphones pequenos;

smartphones grandes;

tablets;

notebooks;

desktops;

telas grandes.

O mobile é prioridade porque grande parte dos clientes provavelmente chegará por Google Maps, redes sociais ou WhatsApp.

24. UX

A navegação deve ser simples.

Em no máximo poucos segundos o visitante deve conseguir responder:

O que essa loja vende?

Onde ela fica?

Como vejo as roupas?

Como falo com a loja?

Ela é confiável?

Posso retirar ou receber minha compra?

Evitar pop-ups invasivos.

Não pedir cadastro.

Não exigir login.

Não criar etapas desnecessárias antes de entrar em contato.

25. Arquitetura do projeto

Desenvolva com código organizado e preparado para manutenção.

Preferências:

React;

TypeScript;

stack padrão e estável do Lovable;

componentes reutilizáveis;

separação entre componentes visuais, conteúdo e dados;

tipagem adequada;

estrutura de pastas clara;

código simples e legível.

Evite overengineering.

Essa é uma loja local e o projeto deve permanecer simples, rápido e fácil de manter.

Não adicionar backend ou banco de dados apenas porque é possível.

Se o catálogo inicial puder ser mantido de forma simples e tipada, prefira a solução mais simples.

Deixar uma fronteira clara para futuramente migrar os produtos para Supabase ou outro backend sem reconstruir a interface.

26. Segurança e privacidade

Mesmo sendo um site simples:

não expor secrets;

não colocar tokens privados no frontend;

validar dados externos;

utilizar dependências confiáveis;

evitar dependências desnecessárias;

links externos devem seguir práticas seguras;

não coletar dados pessoais sem necessidade.

Se futuramente houver formulário, analytics ou cookies não essenciais, adequar o projeto à LGPD.

Nesta versão, minimizar coleta de dados.

27. Analytics

Preparar arquitetura para adicionar futuramente:

Google Analytics;

Google Search Console;

Meta Pixel.

Mas não inventar IDs nem adicionar trackers falsos.

Os eventos importantes a serem rastreados futuramente são:

clique no WhatsApp;

clique em "Como chegar";

clique em produto;

clique em Facebook;

visualização de catálogo;

conversão de interesse em produto.

28. Conteúdo administrável

Centralize informações como:

telefone;

endereço;

links sociais;

produtos;

categorias;

avaliações;

horários;

textos institucionais.

Não espalhar esses dados hardcoded em dezenas de componentes diferentes.

Assim alterações futuras devem poder ser feitas em um único lugar.

29. Estados de interface

Implementar corretamente:

loading;

produto sem foto;

catálogo vazio;

busca sem resultado;

erro;

link indisponível.

Exemplo:

Se não houver produtos em determinada categoria, não mostrar uma tela quebrada.

Mostrar:

Novidades chegando por aqui. Fale conosco pelo WhatsApp para conhecer as peças disponíveis na loja.

30. Fotografias

Fotografia é extremamente importante para este projeto.

Estruture o site para usar fotos reais da loja e das roupas assim que forem fornecidas.

As imagens ideais serão:

fachada;

interior;

araras;

vestidos;

conjuntos;

moda infantil;

detalhes das peças;

clientes ou modelos, caso haja autorização;

novidades;

vitrines.

Não alterar artificialmente fotos de produtos a ponto de criar expectativa diferente do produto real.

31. Microinterações

Adicionar apenas animações sutis:

hover em produtos;

transições suaves;

entrada discreta de seções;

underline ou mudança sutil nos links;

feedback visual nos botões.

Não utilizar animações exageradas.

Respeitar prefers-reduced-motion.

32. Resultado esperado

Quero uma experiência comparável ao site de uma pequena boutique profissional, não a uma landing page genérica.

Características fundamentais:

Elegante.
Feminino sem exagero.
Comercial.
Local.
Rápido.
Confiável.
Fácil de usar.
Muito bom no celular.
Focado em conversão via WhatsApp.

Primeiro desenvolva a versão completa da homepage e a estrutura visual global.

Depois reutilize o mesmo design system para construir as demais páginas e rotas.

Mantenha consistência total de:

espaçamento;

tipografia;

botões;

cards;

ícones;

imagens;

estados;

navegação.

Ao final, revise o projeto procurando:

erros de layout;

textos genéricos;

informações inventadas;

links quebrados;

problemas de responsividade;

problemas de contraste;

overflow mobile;

componentes duplicados;

problemas básicos de SEO;

problemas de acessibilidade;

erros TypeScript;

warnings de console.

Não considere o projeto concluído enquanto esses problemas evitáveis permanecerem.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://morafeminina.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/98f61720-985a-4b1a-b19d-ad05d280ec38).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Demonstração no GitHub Pages

`npm run pagina` monta o site em `pagina/`. O conteúdo dessa pasta vai para a
branch `pagina`, que é a única coisa publicada. Ela pede para não aparecer no
Google, para não concorrer com o endereço oficial.
