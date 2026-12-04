# Guia rápido --- estrutura HTML

## Como alterar os jogos

Na seção **01 --- BIBLIOTECA**, cada jogo fica dentro de um `<article>`.

Para adicionar ou editar um jogo: - **Categoria:** altere o texto do
`<span>` (ex.: `ARCADE`). - **Nome:** altere o texto do `<h2>`. -
**Descrição:** edite os textos dos `<p>`. - **Capa:** a primeira `<div>`
do artigo é reservada para a capa; a imagem pode ser inserida nela. -
**Botão Jogar:** altere o caminho do arquivo no `href` do `<a>`. -
**Botão Fechar:** mantenha o botão e sua estrutura se a interação
depender do `script.js`.

Na seção **02 --- UNIVERSO/HISTÓRIA**, cada jogo também fica em um
`<article>`: - `<img>`: imagem do jogo. Altere `src` para trocar o
arquivo e `alt` para descrever a imagem. - `<h3>`: título da história. -
`<p>`: texto da história. Adicione ou remova parágrafos conforme
necessário.

Ao adicionar um jogo, mantenha a estrutura dos artigos existentes para
preservar o funcionamento do CSS e do JavaScript.

## O que cada tag faz

  -----------------------------------------------------------------------
  Tag                                 Função no projeto
  ----------------------------------- -----------------------------------
  `<html>`                            Elemento raiz; `lang="pt-BR"`
                                      define o idioma.

  `<head>`                            Metadados, título da página e
                                      ligação com o CSS.

  `<meta>`                            Define codificação, viewport e
                                      informações da página.

  `<title>`                           Nome exibido na aba do navegador.

  `<link>`                            Carrega o arquivo `style.css`.

  `<body>`                            Contém todo o conteúdo visível da
                                      página.

  `<main>`                            Agrupa o conteúdo principal.

  `<video>` / `<source>`              Exibe o vídeo de fundo e indica seu
                                      arquivo.

  `<nav>`                             Barra de navegação com o nome do
                                      site e botões.

  `<header>`                          Cabeçalho de uma página ou seção.

  `<section>`                         Separa áreas do conteúdo, como
                                      biblioteca e histórias.

  `<article>`                         Agrupa o conteúdo de um jogo.

  `<div>`                             Agrupa elementos para organização e
                                      estilização.

  `<span>`                            Destaca pequenos textos, como
                                      categorias e etiquetas.

  `<h1>`, `<h2>`, `<h3>`              Títulos em níveis hierárquicos.

  `<strong>`                          Dá destaque semântico ao texto.

  `<p>`                               Parágrafo de texto.

  `<button>`                          Botão de ação.

  `<a>`                               Link; `href` define o destino e
                                      `target="_blank"` abre em nova aba.

  `<img>`                             Exibe uma imagem; `src` define o
                                      arquivo e `alt` sua descrição.

  `<footer>`                          Rodapé da página.

  `<script>`                          Carrega o JavaScript (`script.js`).
  -----------------------------------------------------------------------

