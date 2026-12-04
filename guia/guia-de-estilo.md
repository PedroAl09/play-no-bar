# Guia rápido --- CSS do Play no Bar

## Como alterar elementos

-   **Cores gerais:** edite as variáveis em `:root` (`--bg`,
    `--primary`, `--text` etc.). Elas são reutilizadas no restante do
    CSS.

-   **Fonte e fundo da página:** altere as regras de `body`.

-   **Largura geral do conteúdo:** procure `width: min(1100px, ...)` nos
    elementos `nav`, `header`, `section` e `footer`.

-   **Menu:** `main > nav`. Os estilos de `h1` alteram o nome do site;
    `article button` altera os botões do menu.

-   **Apresentação inicial:** `main > header`. Altere `h2`, `strong` e
    `p` para mudar o título, o destaque e o texto.

-   **Biblioteca de jogos:** `main > section > div > article`. Cada
    `article` representa um card.

-   **Tamanho dos cards:** em `> article`, altere `width` e `height`.
-   **Imagem de cada card:** os seletores `&:nth-of-type(1)`, `(2)`,
    `(3)` e `(4)` definem a imagem do primeiro, segundo, terceiro e
    quarto card. Troque o caminho em `background-image`.

-   **Frente e verso do card:** `> div:first-child` estiliza a frente;
    `> div:last-child` estiliza o verso.

-   **Botões do card:** procure `& button`. `> button` estiliza o botão
    Fechar; `> a > button` estiliza o botão Jogar.

-   **Virada do card:** `[data-flipped="true"]` aplica a rotação. Essa
    regra depende do atributo definido pelo JavaScript; não altere sem
    ajustar também o `script.js`.

-   **Histórias dos jogos:** `section:last-of-type > article`. Ajuste
    espaçamento, tamanho da imagem e tipografia nessa área.

-   **Rodapé:** `main > footer`.
-   **Celular:** dentro de `@media (max-width: 700px)` ficam os ajustes
    para telas menores.

## Como ler os seletores aninhados

Este arquivo usa CSS aninhado (nesting): - `>` seleciona um filho
direto. Ex.: `> nav` seleciona o `nav` que é filho direto de `main`. -
`&` representa o seletor externo. Ex.: `&:hover` aplica o estilo quando
o elemento está sob o mouse. - `:first-child` e `:last-child` selecionam
o primeiro e o último filho. - `:nth-of-type(2)` seleciona o segundo
elemento daquele tipo entre os irmãos. - `:last-of-type` seleciona o
último elemento daquele tipo. - `::after` cria um pseudo-elemento depois
do conteúdo; aqui é usado na camada de escurecimento sobre o vídeo. -
`@media` aplica regras conforme as características da tela.

## Propriedades mais usadas

  -----------------------------------------------------------------------
  Propriedade                         O que controla
  ----------------------------------- -----------------------------------
  `color` / `background`              Cor do texto e do fundo.

  `background-image`                  Imagem usada como fundo.

  `width` / `height`                  Largura e altura.

  `margin` / `padding`                Espaço externo e interno.

  `display: flex`                     Organiza os filhos com Flexbox.

  `gap`                               Espaço entre os filhos de um
                                      layout.

  `align-items` / `justify-content`   Alinhamento dos itens no Flexbox.

  `position` / `inset`                Posicionamento do elemento.

  `overflow`                          Controla conteúdo que ultrapassa os
                                      limites.

  `border` / `border-radius`          Borda e arredondamento dos cantos.

  `transform`                         Aplica rotação, escala ou
                                      deslocamento.

  `transition`                        Suaviza mudanças de estilo.

  `z-index`                           Define a ordem das camadas.

  `font-size` / `font-weight`         Tamanho e espessura do texto.

  `object-fit` / `background-size`    Ajusta imagem dentro da área.

  `opacity`                           Controla transparência.
  -----------------------------------------------------------------------

**Atenção:** a ordem dos cards importa para `:nth-of-type()`, pois cada
posição recebe uma imagem específica. Ao adicionar, remover ou reordenar
cards, confira esses seletores.

O arquivo também importa `./animations/animations.css`.
