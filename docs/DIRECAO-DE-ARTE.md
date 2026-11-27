# Direção de arte

Notas de projeto para que a peça continue coerente quando o conteúdo for trocado por outro cliente no gerador.

## 1. Princípio

O site não vende procedimento, vende **olhar**. A composição parte de duas ideias:

1. **Revista, não catálogo.** Cada seção é uma página de revista de moda: muito ar, tipografia grande, foto tratada como matéria editorial, não como produto.
2. **Assimetria controlada.** Nada de grade simétrica de cartões. As massas (foto, texto, vazio) se alternam em ritmo irregular, mas sempre ancoradas nas mesmas margens.

O que foi deliberadamente evitado: página de links, cartões empilhados, glassmorphism, gradientes decorativos, sombras difusas, cantos arredondados, ícones coloridos, badges e "pílulas". A hierarquia é feita por escala, cor e espaço — não por caixas.

## 2. Paleta

| Token | Hex | Uso |
| --- | --- | --- |
| `--wine` | `#49232D` | Cor de marca: títulos, CTA, fundos de contraste. |
| `--wine-deep` | `#33141C` | Profundidade em fotos, overlays e rodapé. |
| `--cream` | `#F8F1E8` | Fundo principal (papel). |
| `--cream-deep` | `#F1E6D7` | Faixas e blocos secundários. |
| `--rose` | `#BD8F8D` | Acento suave, estados de hover, legendas sobre vinho. |
| `--champagne` | `#C7AA88` | Filetes, numeração, detalhes de luz. |
| `--graphite` | `#282325` | Texto corrido e microcopy. |
| `--ink` | `#2C2327` | Corpo de texto principal. |
| `--muted` | `rgba(40,35,37,.62)` | Legendas e metadados. |
| `--line` | `rgba(73,35,45,.16)` | Divisórias de 1 px sobre creme. |
| `--line-light` | `rgba(248,241,232,.24)` | Divisórias sobre vinho/foto. |

Proporção de uso aproximada: 70% creme, 20% vinho, 10% foto quente. O rosa queimado e o champagne aparecem em doses mínimas — são tempero, não base.

Contraste medido (WCAG 2.1): creme sobre vinho = 12,0:1; tinta sobre creme = 13,6:1; rosa queimado sobre vinho = 4,8:1; champagne sobre vinho = 6,1:1. Legendas sobre foto sempre recebem scrim ou gradiente local.

## 3. Tipografia

| Papel | Fonte | Pesos | Uso |
| --- | --- | --- | --- |
| Display | Cormorant Garamond | 300, 400, 500 + itálicos | Títulos, nome da marca, citação, números de seção. |
| Texto | Jost | 300, 400, 500 | Corpo, rótulos em caixa alta, microcopy, botões. |

Escala fluida (todos os tamanhos usam `clamp`, sem breakpoints intermediários):

| Token | Faixa | Onde |
| --- | --- | --- |
| `--fs-hero` | 2,55 → 5 rem | Título do hero (3 linhas). |
| `--fs-h2` | 1,9 → 3,1 rem | Títulos de seção. |
| `--fs-h3` | 1,5 → 2,15 rem | Nome de serviço, nome da profissional. |
| `--fs-lead` | 0,95 → 1,06 rem | Parágrafo de abertura. |
| `--fs-body` | 0,9 → 0,97 rem | Texto corrido, `line-height` 1,7. |
| `--fs-small` | 0,8125 rem | Legendas, horários. |
| `--fs-micro` | 0,6875 rem | Rótulos em caixa alta, `letter-spacing` 0,18em. |

Regras: entrelinha apertada nos displays (0,92–0,96), generosa no corpo (1,7); caixa alta só em microcopy; itálico reservado para a última linha do hero, citações e a segunda metade do wordmark ("Maison *Regard*").

Fontes self-hosted em `assets/fonts`, subsets `latin` e `latin-ext` (8 arquivos, 224 KB no total). Cormorant e Jost são SIL OFL — podem ser embutidas em projeto comercial.

## 4. Grade e composição

- **Desktop (≥ 900 px):** duas colunas, painel fotográfico com 46% da largura (`--plate-w`) e conteúdo com 54%. O painel é `position: sticky` e acompanha a rolagem; a foto troca por corte (clip-path) conforme a seção entra, sem barra de rolagem interna.
- **Mobile (< 900 px):** composição vertical. Hero full-bleed com o retrato integrado ao texto, recorte macro sobreposto no canto superior direito e tipografia invadindo a imagem. Sem moldura de celular.
- **Margens:** `--pad` de 22 px a 84 px; `--pad-tight` de 18 px a 34 px para blocos internos. Tudo alinhado a uma única coluna de texto.
- **Ritmo vertical:** seções alternam respiro grande (clamp 96–190 px) e blocos compactos; filetes de 1 px fazem a separação em vez de caixas.
- **Portfólio:** composição assimétrica com seis formatos (`wide`, `tall`, `square`, `portrait`, `tallish`, `panorama`), sem duas células iguais lado a lado.

## 5. Fotografia

Direção: campanha de beleza com luz lateral quente, fundo vinho ou linho cru, pele sem brilho, olhos fechados ou semiabertos, enquadramentos próximos. Nada de stock genérico de "spa".

- Hero 4:5, detalhe 1:1, serviços 4:3, ateliê 3:4, galeria variada.
- Tratamento: contraste suave, sombras quentes, grão discreto (overlay CSS `grain` a ~4% de opacidade).
- Todas as imagens em WebP (qualidade 80–84), total ~916 KB para 14 arquivos; `og-image.jpg` em 1200 × 630.

## 6. Movimento

O movimento é editorial, não decorativo. Nada de "fade-in" genérico como único recurso.

| Momento | Comportamento |
| --- | --- |
| Abertura | Cortina vinho com o wordmark subindo, um filete que se desenha e a assinatura do estúdio — cerca de 2 s no total, uma vez por sessão (`sessionStorage`). |
| Hero | Linhas do título sobem de trás de uma máscara, com 105 ms de defasagem entre elas; foto entra com leve escala (1,06 → 1) e o recorte macro aparece por último. |
| Seções | Títulos revelados por máscara (`clip-path`), parágrafos e filetes em sequência; imagens com máscara de baixo para cima. |
| Painel desktop | Troca de foto por corte vertical suave (1,35 s) conforme o serviço ou a seção entra em foco; leve parallax (cerca de ±15 px no painel e ±25 px na galeria). |
| Microinterações | Filetes que crescem no hover, seta que desliza 4 px, sublinhado que se desenha, botões com inversão de cor em 0,5 s. |
| Lightbox | Abertura com escala 0,985 → 1 e backdrop sólido; troca de imagem com fade curto. |
| Barra fixa (mobile) | Aparece após o hero, esconde ao rolar para baixo, reaparece ao subir. |

Curvas: `--ease-out: cubic-bezier(.16,1,.3,1)` para entradas, `--ease: cubic-bezier(.22,.61,.36,1)` para estados. Durações entre 0,5 s e 1,4 s.

`prefers-reduced-motion: reduce` desliga intro, revelações, parallax e transições; o conteúdo aparece no estado final, sem `clip-path` nem `translate`.

## 7. Voz e conteúdo

- Frases curtas, sensoriais, sem superlativo de propaganda ("o melhor", "incrível").
- Nenhuma promessa clínica, nenhum número inventado de clientes ou avaliações.
- Preços e durações sempre com nota de que são de demonstração.
- Aviso de ficção visível no hero e no rodapé, e nos blocos de endereço e retrato.

## 8. Como adaptar para outra marca

1. Troque a paleta em `theme.colors` — a composição foi desenhada para funcionar com um fundo claro e um escuro de contraste.
2. Se a nova marca não for de beleza, mantenha a estrutura (hero + vitrine + portfólio + profissional + visita) e ajuste o vocabulário dos rótulos.
3. Se houver menos imagens, reduza a galeria a quatro itens; a composição assimétrica continua fechando.
4. Se não houver profissional, desligue `visibility.professional` — o painel fotográfico passa a usar apenas hero, detalhe e serviços.
