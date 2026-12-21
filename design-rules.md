# Sunny Eggs — design rules

Este arquivo é o contrato visual do site. Componentes novos devem seguir estas regras antes de ganhar novas variações.

## Direção

Sunny Eggs é uma marca institucional de ovos frescos, cuidadosa e próxima. A interface deve contar a origem, o bem-estar animal e os reconhecimentos da marca com clareza editorial. Não é um e-commerce: não usar carrinho, checkout, assinatura, entrega ou linguagem de compra como eixo da experiência.

## Referências de composição

- Landing pages institucionais com hero em duas colunas e uma tese clara.
- Figma `Home_SunnyEggs` como referência estrutural: ondas de cor, grandes respiros e seções narrativas.
- Direção de embalagem: selos, etiquetas e blocos de cor, sem depender de gradientes fortes ou efeitos 3D.
- O concorrente Mantiqueira em Casa é referência de clareza de UX, não de modelo de negócio ou estrutura de e-commerce.
- A premiação internacional pode ocupar o hero, mas precisa ter uma única hierarquia: título, contexto curto, selo e controle do carrossel.
- O reel de referência reforça um processo por camadas: reunir referências de home, menu, rodapé e botões; definir componentes; depois registrar as regras do site. Para esta implementação, isso significa reutilizar os assets do Figma e evitar imagens geradas que não pertençam ao repertório da marca.

## Paleta

| Token | Valor | Uso |
| --- | --- | --- |
| `--green` | `#42A050` | seções institucionais e ondas |
| `--green-dark` | `#0E3F2B` | hero editorial e rodapé |
| `--beige` | `#F4ECE7` | fundo e respiro |
| `--yellow` | `#FFC80B` | selo visual, destaque e estados ativos |
| `--orange` | `#FF6122` | CTA secundário e acento |
| `--ink` | `#1F1D1E` | texto principal em fundos claros |

## Tipografia, espaçamento e forma

- Títulos: `Merriweather`, 38–64px, peso 700, tracking negativo.
- Corpo e navegação: `Inter`, 12–16px, line-height entre 1.45 e 1.6.
- O hero usa uma imagem/ilustração original da marca e um painel claro de conteúdo; o selo nunca compete com o título.
- Escala base: 8 / 16 / 24 / 32 / 48 / 72 / 120px.
- Margem lateral: `clamp(22px, 8vw, 120px)`.
- Cantos: 5–8px para produto e conteúdo; 24–30px somente para controles pill.
- Linhas: `1px solid rgba(25,96,65,.15)`.

## Componentes e composição

- Botão primário: verde, texto creme, seta simples.
- Botão secundário: laranja, texto branco.
- Hero award: composição aberta, sem card contornando todo o texto. Cada slide combina uma imagem/tema próprio, uma tese curta, o selo como prova e controles próximos do conteúdo. Não usar foto sintética nem overlay pesado para simular profundidade.
- Carrossel: troca automática discreta, setas acessíveis e indicadores; controles ficam junto do conteúdo, nunca soltos sobre a onda.
- Cards de produto: imagem consistente, selo pequeno, nome e ação explícita.
- Ilustrações: CSS/SVG com formas próprias da marca; não usar emoji como imagem principal.
- Toda seção responde uma pergunta: o que é, por que confiar, como comprar, onde entrega ou como usar.
- Toda ação de formulário deve ter sucesso e erro legíveis.
