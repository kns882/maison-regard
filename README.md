# Maison Regard — mini site editorial

Site demonstrativo de uma marca fictícia de lash & brow design, criado como peça de portfólio da **Achei na Área** e estruturado para ser reutilizado como template no gerador de mini sites.

Não é uma página de links, nem um cartão de visitas digital: é uma peça editorial de página única, com hero tipográfico, painel fotográfico fixo no desktop, vitrine de serviços, portfólio com lightbox e contatos compactos.

- **Stack:** HTML5 semântico, CSS moderno (variáveis, grid, `clamp`, `clip-path`), JavaScript modular sem dependências.
- **Build:** um único script Node (`tools/build.mjs`), sem pacotes externos.
- **Conteúdo:** 100% centralizado em `config/site.config.js`.
- **Publicação:** qualquer hospedagem estática (Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3, hospedagem compartilhada).
- **Status:** demonstração fictícia, `noindex` por padrão. Marca, textos, endereço, telefones e pessoas são inventados; as imagens foram geradas para a demonstração.

---

## 1. Rodar localmente

Abrir `index.html` direto no navegador (`file://`) funciona: layout, imagens, fontes e interações respondem. O único ruído é no console — o Chrome bloqueia o `preload` das fontes nesse protocolo por CORS, embora o `@font-face` continue carregando. Para um console limpo e paridade com produção, use um servidor local:

```bash
# opção 1 — Python (já vem no macOS e na maioria das distribuições Linux)
python3 -m http.server 4173

# opção 2 — Node
npx serve . -l 4173
```

Depois acesse `http://localhost:4173`.

> A pasta precisa ser servida a partir da raiz do projeto, porque os caminhos de CSS, JS e imagens são relativos (`assets/...`).

## 2. Estrutura

```
maison-regard/
├── index.html                 # página pré-renderizada (artefato do build)
├── robots.txt                 # gerado no build
├── sitemap.xml                # gerado no build (apenas se index: true)
├── config/
│   └── site.config.js         # TODO o conteúdo comercial, tema e visibilidade
├── assets/
│   ├── css/
│   │   ├── base.css           # reset, tokens, tipografia, textura, intro
│   │   ├── layout.css         # atos, painel fixo, hero, seções, galeria, rodapé
│   │   ├── components.css     # botões, linhas de serviço, lightbox, sheet, toast
│   │   ├── motion.css         # revelações, máscaras, reduced motion
│   │   └── fonts.css          # @font-face local (subsets latin / latin-ext)
│   ├── js/
│   │   ├── render.js          # config → HTML (UMD: navegador e Node)
│   │   ├── app.js             # boot, tema, render, metadados, intro
│   │   ├── motion.js          # revelações, painel fixo, parallax, progresso
│   │   ├── gallery.js         # lightbox com teclado, swipe e foco
│   │   └── booking.js         # CTA, seleção de WhatsApp, toast de demonstração
│   ├── fonts/                 # 8 arquivos woff2 (Cormorant Garamond e Jost, subsets latin e latin-ext)
│   └── img/                   # 14 WebP + og-image.jpg + favicon.svg
├── tools/
│   ├── shell.html             # esqueleto HTML com marcadores de build
│   └── build.mjs              # gerador estático (index, robots, sitemap)
├── preview/
│   ├── desktop.jpg            # captura 1440 × 900 para catálogo/portfólio
│   └── mobile.jpg             # captura 390 × 844
└── docs/
    ├── CONFIGURACAO.md        # referência campo a campo do config
    └── DIRECAO-DE-ARTE.md     # sistema visual, tipografia, motion e decisões
```

## 3. Build

```bash
node tools/build.mjs
```

O script lê `config/site.config.js`, renderiza o HTML com `assets/js/render.js` e grava:

| Arquivo | Quando é gerado |
| --- | --- |
| `index.html` | sempre — HTML completo, já preenchido (funciona sem JS) |
| `robots.txt` | sempre — `Disallow: /` quando `meta.robots.index` é `false` |
| `sitemap.xml` | somente quando `meta.robots.index` é `true` |

Rode o build sempre que alterar o config. Em produção, o HTML pré-renderizado é o que o visitante e os robôs recebem; no navegador, o JS re-renderiza o mesmo markup a partir do config (necessário para o preview ao vivo do gerador).

## 4. Personalizar

Todo o conteúdo está em `config/site.config.js`. Os blocos principais:

| Bloco | O que controla |
| --- | --- |
| `meta` | título, descrição, keywords, canonical, Open Graph, `theme-color`, `noindex`, aviso de demonstração, JSON-LD |
| `brand` | nome, nome curto, segmento, cidade, assinatura e logotipo (wordmark ou imagem) |
| `theme` | paleta, famílias tipográficas, raio de canto e largura do painel fotográfico |
| `hero` | eyebrow, três linhas do título (com itálico por linha), descrição, CTAs, imagens e legendas |
| `quickLinks` | faixa de atalhos — cada item tem `enabled` |
| `services` | eyebrow, título, intro, nota de rodapé, itens (nome, descrição, preço, duração, foto) |
| `gallery` | itens do portfólio (src, alt, legenda, proporção e formato de composição) |
| `professional` | retrato, nome, função, biografia em parágrafos, citação e nota |
| `info` | horários, localização, pagamentos, redes e telefone |
| `contacts` | lista de WhatsApps (nome, função, número, mensagem) e telefones |
| `booking` | link externo de agendamento, rótulos do CTA, textos do seletor de contato |
| `visibility` | liga/desliga seções e blocos inteiros |

Referência completa, com tipo e efeito de cada campo: [`docs/CONFIGURACAO.md`](docs/CONFIGURACAO.md).

### Regras de conteúdo condicional

- **Seções vazias ou desligadas não aparecem.** `visibility.services: false` remove a seção inteira — e o atalho correspondente — sem deixar espaço vazio.
- **Serviço sem foto, preço ou duração** renderiza apenas o que existe (a linha se reorganiza).
- **Um contato de WhatsApp:** o CTA principal abre a conversa direto. **Dois ou mais:** abre o seletor de responsável. Nenhuma mensagem é enviada automaticamente em nenhum dos casos.
- **`booking.externalUrl` preenchido:** todos os CTAs principais apontam para a agenda externa e o seletor de WhatsApp deixa de ser acionado pelo CTA (os contatos continuam disponíveis na seção de visita).
- **`meta.robots.index: true`:** remove o `noindex`, gera `sitemap.xml` e libera o `robots.txt`.

## 5. Imagens

As imagens vivem em `assets/img/` e são referenciadas por caminho relativo no config. Para trocar:

1. Exporte em WebP (ou JPG) com no máximo ~1600 px no lado maior e ~200 KB por arquivo.
2. Mantenha as proporções esperadas: hero `4:5`, detalhe `1:1`, serviços `4:3`, ateliê `3:4`, galeria conforme o campo `ratio`.
3. Atualize `src` e `alt` no config — o `alt` é obrigatório para acessibilidade e SEO.
4. Atualize `assets/img/og-image.jpg` (1200 × 630) se mudar a campanha.

As imagens desta demonstração foram geradas por IA para uso exclusivo na peça; não representam pessoas reais e não devem ser usadas como retrato de clientes.

## 6. SEO, GEO e AEO

- Um `<h1>` por página, hierarquia de headings consistente e landmarks (`header`, `main`, `section`, `footer`).
- Metadados configuráveis: title, description, canonical, Open Graph e Twitter Card.
- Dados estruturados JSON-LD (`BeautySalon` + `Offer`s) gerados a partir do config, com endereço, horários e faixas de preço.
- `alt` descritivo em todas as imagens, legendas em figuras e texto real (sem texto dentro de imagem).
- Conteúdo visível sem JavaScript e sem animação — o HTML pré-renderizado carrega todo o texto.
- Por ser demonstração, o site sai com `noindex, nofollow` e `robots.txt` bloqueando rastreamento. Ao publicar para um cliente real, troque `meta.robots.index` para `true`, ajuste `canonical` e rode o build.

## 7. Deploy

Qualquer hospedagem estática funciona. Exemplos:

```bash
# Netlify
npx netlify deploy --prod --dir .

# Vercel
npx vercel --prod

# GitHub Pages — publique a raiz do repositório na branch principal
```

Para GitHub Pages em subpasta (`usuario.github.io/repo/`), os caminhos relativos já funcionam; apenas ajuste `meta.canonical` e `meta.ogImage` para URLs absolutas.

## 8. Acessibilidade e movimento

- Skip link, foco visível, `aria-*` nos diálogos, foco preso no lightbox e no seletor de contato, `Esc` para fechar.
- Lightbox navegável por teclado (setas) e por toque (swipe), com contador e legenda.
- Contraste conferido nos pares texto/fundo principais (creme sobre vinho, vinho sobre creme, legendas sobre foto com scrim).
- `prefers-reduced-motion: reduce` desliga intro, revelações, parallax e transições — todo o conteúdo aparece imediatamente.
- Alvos de toque com no mínimo 44 px; barra fixa de agendamento no mobile respeitando `safe-area-inset`.

## 9. Compatibilidade

Navegadores modernos com suporte a CSS custom properties, grid, `clamp()`, `:has()` (usado apenas como refinamento progressivo), `dialog` e `IntersectionObserver` — Chrome/Edge 105+, Safari 16+, Firefox 110+. Em navegadores sem `dialog`, o lightbox e o seletor caem para um painel fixo simples.

## 10. Créditos

- **Direção, design e código:** Achei na Área.
- **Tipografia:** Cormorant Garamond (Christian Thalmann) e Jost (Owen Earl), ambas sob SIL Open Font License 1.1, self-hosted em subsets `latin` e `latin-ext`.
- **Imagens:** geradas por IA para esta demonstração, com direção de arte própria. Pessoas, marca, endereço e telefones são fictícios.
- **Ícones:** desenhados em SVG inline, sem biblioteca externa.

Nenhuma dependência de runtime, nenhuma chamada de rede além do próprio site. O projeto pode ser copiado, versionado e publicado sem o Manus.
