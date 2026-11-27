# Referência de configuração

Arquivo: `config/site.config.js`
Formato: objeto JavaScript exportado como `window.MAISON_REGARD` e `module.exports`.
Depois de qualquer alteração, rode `node tools/build.mjs` para atualizar o `index.html`.

Campos marcados como **obrigatórios** sustentam a composição; os demais são opcionais e, quando ausentes, o bloco correspondente simplesmente não aparece.

---

## `meta`

| Campo | Tipo | Efeito |
| --- | --- | --- |
| `lang` | string | `lang` do documento e locale de formatação de preço (`pt-BR`). |
| `title` | string | `<title>`, `og:title`, `twitter:title`. |
| `titleTemplate` | string | Reservado para o gerador (`%s`). No site, o título é usado como está. |
| `description` | string | Meta description, `og:description` e descrição do JSON-LD. |
| `keywords` | string[] | Meta keywords (baixo peso em SEO, útil em alguns buscadores e no gerador). |
| `canonical` | URL | `link rel=canonical`, `og:url` e base do JSON-LD. Use a URL final, com barra no fim. |
| `ogImage` | caminho | Imagem de compartilhamento, 1200 × 630. Relativa na página, absoluta no JSON-LD. |
| `ogType` | string | `website` por padrão. |
| `themeColor` | hex | Cor da barra do navegador em Android/iOS. |
| `locale` | string | `og:locale` (`pt_BR`). |
| `robots.index` | boolean | `false` gera `noindex, nofollow` + `robots.txt` bloqueando. `true` libera indexação e gera `sitemap.xml`. |
| `robots.follow` | boolean | Acompanha `index`. |
| `demo` | boolean | `true` exibe o selo "Demonstração fictícia" no hero e no rodapé. |
| `demoLabel` | string | Texto curto do selo. |
| `demoNotice` | string | Aviso completo no rodapé. |
| `author` | string | Crédito do rodapé. |
| `structuredData` | boolean | Liga/desliga o JSON-LD (`BeautySalon` + ofertas). |

## `brand`

| Campo | Tipo | Efeito |
| --- | --- | --- |
| `name` | string | Nome completo. É dividido em duas partes na composição (primeira palavra em sans, restante em serifada itálica) — ex.: "Maison *Regard*". |
| `shortName` | string | Uso compacto (barra fixa, metadados). |
| `segment` | string | "Lash & Brow Studio". Aparece no painel, no hero e no rodapé. |
| `city` | string | Cidade no topo da coluna de conteúdo. |
| `tagline` | string | Assinatura curta para reuso no gerador. |
| `logo.type` | `"wordmark"` \| `"image"` | Wordmark tipográfico (padrão) ou imagem. |
| `logo.image` | caminho | Usado quando `type: "image"`. Prefira SVG com `currentColor` para herdar a cor do contexto. |
| `logo.alt` | string | Texto alternativo do logotipo em imagem. |

## `theme`

| Campo | Tipo | Efeito |
| --- | --- | --- |
| `colors.*` | hex / rgba | Viram variáveis CSS `--wine`, `--cream`, `--rose`, `--champagne`, `--graphite`, `--ink`, `--muted`, `--line`, `--line-light`. CamelCase é convertido em kebab-case (`wineDeep` → `--wine-deep`). |
| `fonts.display` | string | Pilha serifada editorial. |
| `fonts.sans` | string | Pilha sans refinada. |
| `radius` | comprimento | `0px` mantém o corte editorial. `8px`+ suaviza botões e imagens. |
| `plateRatio` | porcentagem | Largura do painel fotográfico no desktop (`46%`). Abaixo de 900 px o layout passa a ser vertical. |

> Se trocar as famílias tipográficas, atualize também `assets/css/fonts.css` e os `preload` em `tools/shell.html`.

## `hero`

| Campo | Tipo | Efeito |
| --- | --- | --- |
| `eyebrow` | string | Linha fina acima do título, com filete. |
| `title` | `{ text, style }[]` | Uma entrada por linha. `style: "italic"` aplica itálico editorial àquela linha. |
| `description` | string | Parágrafo curto (2–3 linhas). |
| `ctaLabel` | string | Rótulo do CTA principal. O destino vem de `booking`. |
| `secondaryLabel` | string | Link secundário que rola até os serviços. |
| `scrollLabel` | string | Microcopy do rodapé do hero. |
| `image` | caminho | Retrato principal (4:5). Também alimenta o painel fixo. |
| `imageAlt` | string | Alt do retrato. |
| `detailImage` | caminho | Macro (1:1) usado como recorte sobreposto no mobile e como segundo quadro do painel. |
| `detailAlt` | string | Alt do macro. |
| `caption` | string | Legenda vertical no painel (desktop). |
| `indexLabel` | string | Rótulo do índice do painel. |

## `quickLinks`

Array de atalhos. Cada item:

| Campo | Tipo | Efeito |
| --- | --- | --- |
| `id` | string | Identificador estável. |
| `type` | `instagram` \| `maps` \| `review` \| `phone` \| `custom` | Define o ícone e o comportamento padrão. |
| `icon` | `instagram` \| `pin` \| `star` \| `phone` \| `arrow` | Ícone SVG. |
| `label` | string | Rótulo em caixa alta. |
| `value` | string | Detalhe em segunda linha (handle, bairro, etc.). |
| `href` | URL | Destino. `tel:` para telefone. |
| `external` | boolean | Abre em nova aba com `rel="noopener"`. |
| `enabled` | boolean | `false` remove o atalho da faixa. |

A faixa some por inteiro se todos estiverem desligados ou se `visibility.quickLinks` for `false`.

## `services`

| Campo | Tipo | Efeito |
| --- | --- | --- |
| `eyebrow`, `title`, `intro` | string | Cabeçalho editorial da seção. |
| `footnote` | string | Nota discreta sob a lista. |
| `ctaLabel` | string | Rótulo do CTA contextual de cada serviço. |
| `items[].id` | string | Usado no vínculo com o painel fotográfico (`data-service`). |
| `items[].name` | string | Nome do procedimento. |
| `items[].description` | string | Uma a duas frases. |
| `items[].price` | `{ from, currency, prefix }` \| `null` | `null` oculta o preço. `from` é numérico; a formatação usa `Intl.NumberFormat`. |
| `items[].duration` | string \| `null` | Ex.: `"1h30"`. `null` oculta a duração. |
| `items[].image` | caminho \| `null` | Foto 4:3. Sem foto, a linha usa apenas tipografia. |
| `items[].imageAlt` | string | Alt da foto. |
| `items[].enabled` | boolean | `false` remove o serviço (e o quadro do painel). |

Com `visibility.services: false`, a seção, o CTA secundário do hero e a entrada correspondente do JSON-LD desaparecem.

## `gallery`

| Campo | Tipo | Efeito |
| --- | --- | --- |
| `items[].src` | caminho | Obrigatório. Sem `src`, o item é ignorado. |
| `items[].alt` | string | Descrição para leitores de tela e SEO. |
| `items[].caption` | string | Legenda numerada sob a imagem e no lightbox. |
| `items[].ratio` | string | Informativo (`3:2`, `2:3`, `1:1`…). A proporção visual vem do `layout`. |
| `items[].layout` | `wide` \| `tall` \| `square` \| `portrait` \| `tallish` \| `panorama` | Define a célula na composição assimétrica. |

O lightbox segue a ordem do array e mostra contador `atual / total`.

## `professional`

| Campo | Tipo | Efeito |
| --- | --- | --- |
| `eyebrow`, `title`, `role` | string | Cabeçalho e função. |
| `bio` | string[] | Um parágrafo por item. |
| `quote` | string | Citação em destaque (serifada itálica). |
| `image`, `imageAlt` | caminho / string | Retrato 3:4. Sem imagem, o bloco vira texto + citação. |
| `caption` | string | Legenda sobre o retrato. |
| `note` | string | Aviso de ficção sob o bloco. |

Não inclua certificações, prêmios, avaliações ou números de clientes sem lastro real.

## `info`

| Campo | Tipo | Efeito |
| --- | --- | --- |
| `hours.items[]` | `{ days, time }` | Tabela de horários. |
| `location.venue`, `address`, `city` | string | Bloco de endereço. |
| `location.note` | string | Aviso (ex.: endereço fictício). |
| `location.mapsHref` | URL | Link "Como chegar". |
| `payments.items[]` | string[] | Formas de pagamento em linha. |
| `payments.note` | string | Observação (parcelamento etc.). |
| `social.items[]` | `{ label, handle, href }` | Só itens com `href` são renderizados; o WhatsApp fica no bloco de contatos. |
| `phone` | `{ label, value, href, note }` | Telefone principal. |

Cada bloco respeita `visibility.hours`, `visibility.location`, `visibility.payments`, `visibility.social`, `visibility.phone`. Blocos vazios não são renderizados.

## `contacts`

```js
contacts: {
  whatsapp: [
    { id, name, role, number, display, message, enabled }
  ],
  phones: [
    { id, name, number, display, enabled }
  ]
}
```

- `number` deve estar em formato internacional sem símbolos (`5511999999999`) — é o que entra no link `wa.me`.
- `display` é o que o visitante lê.
- `message` é o texto pré-preenchido da conversa (não é envio automático).
- Apenas contatos com `enabled !== false` e `number` válido entram na lista.

**Comportamento do CTA**

| Cenário | Resultado |
| --- | --- |
| `booking.externalUrl` preenchido | CTA principal abre a agenda externa em nova aba. |
| `externalUrl: null` + 1 WhatsApp | CTA abre a conversa direto. |
| `externalUrl: null` + 2 ou mais | CTA abre o seletor de responsável; cada opção abre o WhatsApp correspondente. |
| Nenhum WhatsApp válido | CTA rola até a seção de visita. |

Em demonstração (`meta.demo: true`), as ações são interceptadas e exibem um toast "Ação simulada nesta demonstração" — nenhuma janela externa é aberta.

## `booking`

| Campo | Tipo | Efeito |
| --- | --- | --- |
| `externalUrl` | URL \| `null` | Agenda externa (Calendly, Booksy, Trinks…). |
| `externalLabel` | string | Rótulo auxiliar para o gerador. |
| `ctaLabel` | string | Texto do CTA principal (hero, serviços, barra fixa). |
| `sheetTitle`, `sheetIntro`, `sheetFooter` | string | Textos do seletor de contato. |
| `successHint` | string | Mensagem ao abrir o WhatsApp. |
| `demoHint` | string | Mensagem do toast em modo demonstração. |

## `visibility`

Todos os valores são booleanos; `false` remove o bloco **e** seus vestígios (divisórias, espaçamento, entradas de menu e JSON-LD).

`quickLinks`, `services`, `gallery`, `professional`, `info`, `hours`, `location`, `payments`, `social`, `phone`, `whatsapp`, `demoNotice`, `plateCaption`, `mobileBookingBar`.

---

## Checklist antes de publicar para um cliente

1. Trocar `meta.title`, `description`, `canonical`, `ogImage` e `themeColor`.
2. Substituir as imagens em `assets/img/` mantendo proporções e atualizar todos os `alt`.
3. Revisar preços, durações e a nota de valores.
4. Preencher `contacts.whatsapp` com números reais e mensagens específicas.
5. Definir `booking.externalUrl` se houver agenda.
6. Ajustar horários, endereço real e link do mapa.
7. `meta.robots.index: true` e `meta.demo: false`.
8. Rodar `node tools/build.mjs` e conferir `index.html`, `robots.txt` e `sitemap.xml`.
9. Testar em 360, 390, 768, 1024 e 1440 px, com teclado e com `prefers-reduced-motion`.
