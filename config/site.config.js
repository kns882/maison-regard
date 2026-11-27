/* ==========================================================================
   MAISON REGARD — CONFIGURAÇÃO CENTRAL DO MINI SITE
   --------------------------------------------------------------------------
   Todo o conteúdo comercial vive aqui. O HTML/CSS/JS é apenas composição.
   Para reaproveitar como template, altere este arquivo (ou substitua-o por
   um JSON equivalente gerado pelo seu mini site generator).

   Compatível com navegador (window.MAISON_REGARD) e com Node (module.exports).
   ========================================================================== */

(function (root, factory) {
  var config = factory();
  root.MAISON_REGARD = config;
  if (typeof module === "object" && module.exports) {
    module.exports = config;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  return {
    /* ---------------------------------------------------------------- SEO */
    meta: {
      lang: "pt-BR",
      title: "Maison Regard — Lash & Brow Studio",
      titleTemplate: "%s",
      description:
        "Extensão de cílios, lash lifting e design de sobrancelhas no Jardim Paulista, São Paulo. Um ateliê dedicado ao seu olhar — agende o seu momento.",
      keywords: [
        "extensão de cílios",
        "lash lifting",
        "design de sobrancelhas",
        "brow lamination",
        "volume brasileiro",
        "lash studio São Paulo"
      ],
      canonical: "https://maisonregard.example.com/",
      ogImage: "assets/img/og-image.jpg",
      ogType: "website",
      themeColor: "#49232D",
      locale: "pt_BR",
      /* Demonstração: manter index:false. Ao trocar pelos dados reais do
         cliente, basta alterar para true — robots.txt é gerado no build. */
      robots: { index: false, follow: false },
      demo: true,
      demoLabel: "Demonstração fictícia",
      demoNotice:
        "Site demonstrativo criado pela Achei na Área. Marca, textos, imagens, endereço e telefones são fictícios.",
      author: "Achei na Área",
      structuredData: true
    },

    /* --------------------------------------------------------------- MARCA */
    brand: {
      name: "Maison Regard",
      shortName: "Maison Regard",
      segment: "Lash & Brow Studio",
      city: "São Paulo",
      tagline: "Seu olhar. Sua expressão. Sua essência.",
      /* Logotipo tipográfico (padrão). Para usar imagem:
         logo: { type: "image", image: "assets/img/logo.svg", alt: "Maison Regard" } */
      logo: {
        type: "wordmark",
        text: "Maison Regard",
        monogram: "MR",
        image: null,
        alt: "Maison Regard"
      }
    },

    /* --------------------------------------------------------------- TEMA */
    theme: {
      colors: {
        wine: "#49232D",
        wineDeep: "#33141C",
        cream: "#F8F1E8",
        creamDeep: "#F1E6D7",
        rose: "#BD8F8D",
        champagne: "#C7AA88",
        graphite: "#282325",
        ink: "#2C2327",
        muted: "rgba(40, 35, 37, 0.62)",
        line: "rgba(73, 35, 45, 0.16)",
        lineLight: "rgba(248, 241, 232, 0.24)"
      },
      fonts: {
        display: '"Cormorant Garamond", "Times New Roman", serif',
        sans: '"Jost", "Helvetica Neue", Arial, sans-serif'
      },
      /* 0 = cantos retos (editorial). Aumente para suavizar o template. */
      radius: "0px",
      plateRatio: "46%"
    },

    /* --------------------------------------------------------------- HERO */
    hero: {
      eyebrow: "Lash & Brow Studio · Jardim Paulista",
      title: [
        { text: "Seu olhar.", style: "normal" },
        { text: "Sua expressão.", style: "normal" },
        { text: "Sua essência.", style: "italic" }
      ],
      description:
        "Cílios desenhados fio a fio, sobrancelhas alinhadas à arquitetura do seu rosto. Um ateliê para o seu olhar — no seu tempo.",
      ctaLabel: "Agendar meu momento",
      secondaryLabel: "Conhecer os serviços",
      scrollLabel: "Role para descobrir",
      image: "assets/img/hero-portrait.webp",
      imageAlt:
        "Retrato editorial de uma mulher com os olhos fechados e extensões de cílios, iluminação lateral quente sobre fundo vinho",
      detailImage: "assets/img/hero-detail.webp",
      detailAlt: "Macro de um olho com extensão de cílios clássica fio a fio",
      caption: "Campanha editorial — acervo fictício",
      indexLabel: "Início"
    },

    /* ------------------------------------------------- ATALHOS DE CONTATO */
    /* Somente ações com enabled:true são renderizadas. */
    quickLinks: [
      {
        id: "instagram",
        type: "instagram",
        icon: "instagram",
        label: "Instagram",
        value: "@maisonregard.studio",
        href: "https://instagram.com/",
        external: true,
        enabled: true
      },
      {
        id: "maps",
        type: "maps",
        icon: "pin",
        label: "Como chegar",
        value: "Jardim Paulista",
        href: "https://maps.google.com/",
        external: true,
        enabled: true
      },
      {
        id: "review",
        type: "review",
        icon: "star",
        label: "Avaliar no Google",
        value: "Sua opinião",
        href: "https://maps.google.com/",
        external: true,
        enabled: true
      },
      {
        id: "phone",
        type: "phone",
        icon: "phone",
        label: "Ligar",
        value: "(11) 0000-0000",
        href: "tel:+551100000000",
        external: false,
        enabled: true
      }
    ],

    /* ----------------------------------------------------------- SERVIÇOS */
    services: {
      eyebrow: "02 — A vitrine",
      title: "Cinco caminhos para o mesmo destino: um olhar sem esforço.",
      intro:
        "Cada procedimento começa por uma conversa e um desenho. O resultado é sempre o seu rosto — apenas mais preciso.",
      footnote:
        "Valores de demonstração, sujeitos a avaliação presencial. Durações aproximadas.",
      ctaLabel: "Agendar",
      items: [
        {
          id: "classica",
          name: "Extensão de cílios clássica",
          description: "Um fio sintético para cada cílio natural. Definição discreta, olhar descansado.",
          price: { from: 120, currency: "BRL", prefix: "a partir de" },
          duration: "1h30",
          image: "assets/img/svc-classic.webp",
          imageAlt: "Perfil de um olho fechado com extensão de cílios clássica",
          enabled: true
        },
        {
          id: "volume",
          name: "Volume brasileiro",
          description: "Leques ultrafinos que constroem densidade sem pesar. Desenho personalizado.",
          price: { from: 150, currency: "BRL", prefix: "a partir de" },
          duration: "2h",
          image: "assets/img/svc-volume.webp",
          imageAlt: "Olho aberto com extensão de cílios em volume brasileiro",
          enabled: true
        },
        {
          id: "lifting",
          name: "Lash lifting",
          description: "Curvatura permanente dos fios naturais. Abre o olhar por semanas, sem manutenção.",
          price: { from: 130, currency: "BRL", prefix: "a partir de" },
          duration: "1h",
          image: "assets/img/svc-lift.webp",
          imageAlt: "Detalhe de cílios naturais curvados por lash lifting",
          enabled: true
        },
        {
          id: "design",
          name: "Design de sobrancelhas",
          description: "Mapeamento, alinhamento e pinça respeitando a arquitetura do rosto.",
          price: { from: 45, currency: "BRL", prefix: "a partir de" },
          duration: "30min",
          image: "assets/img/svc-brow.webp",
          imageAlt: "Detalhe de sobrancelha desenhada com fios alinhados",
          enabled: true
        },
        {
          id: "lamination",
          name: "Brow lamination",
          description: "Fios alinhados e preenchidos, com efeito de sobrancelha escovada.",
          price: { from: 110, currency: "BRL", prefix: "a partir de" },
          duration: "1h",
          image: "assets/img/svc-lamination.webp",
          imageAlt: "Sobrancelha com fios laminados e alinhados para cima",
          enabled: true
        }
      ]
    },

    /* ----------------------------------------------------------- PORTFÓLIO */
    gallery: {
      eyebrow: "03 — Portfólio",
      title: "Caderno de olhares",
      intro:
        "Detalhes, texturas e resultados registrados em ateliê. Toque em uma imagem para ampliar.",
      items: [
        {
          id: "g1",
          src: "assets/img/gallery-01.webp",
          alt: "Mulher deitada em lençóis de linho cru, olhos fechados e cílios longos",
          caption: "Volume brasileiro — luz de fim de tarde",
          ratio: "3:2",
          layout: "wide"
        },
        {
          id: "g2",
          src: "assets/img/gallery-02.webp",
          alt: "Retrato de perfil de uma mulher com olhos fechados e a mão no maxilar",
          caption: "Lash lifting — perfil",
          ratio: "2:3",
          layout: "tall"
        },
        {
          id: "g3",
          src: "assets/img/gallery-03.webp",
          alt: "Macro de cílios contra fundo escuro com luz champanhe",
          caption: "Clássico — detalhe macro",
          ratio: "1:1",
          layout: "square"
        },
        {
          id: "g4",
          src: "assets/img/gallery-04.webp",
          alt: "Mulher diante de um espelho em ambiente de luz âmbar",
          caption: "Antes do atendimento — bastidores",
          ratio: "4:5",
          layout: "portrait"
        },
        {
          id: "g5",
          src: "assets/img/gallery-05.webp",
          alt: "Mãos emoldurando o rosto de uma mulher com olhos fechados",
          caption: "Design de sobrancelhas — mapeamento",
          ratio: "3:4",
          layout: "tallish"
        },
        {
          id: "g6",
          src: "assets/img/gallery-06.webp",
          alt: "Mulher reclinada em uma chaise longue clara, olhos fechados",
          caption: "Volume brasileiro — campanha",
          ratio: "16:9",
          layout: "panorama"
        }
      ]
    },

    /* -------------------------------------------------------- PROFISSIONAL */
    professional: {
      eyebrow: "04 — O ateliê",
      title: "Camille Rocha",
      role: "Lash & brow designer",
      bio: [
        "Camille trabalha com olhares como quem desenha luz: observa o rosto, o ritmo do dia, o que a pessoa quer revelar — e o que prefere guardar.",
        "Cada atendimento começa por uma conversa e termina em silêncio. Aquele silêncio em que a pessoa se reconhece no espelho."
      ],
      quote: "Um bom desenho de cílios não chama atenção para si. Chama atenção para você.",
      image: "assets/img/atelier-portrait.webp",
      imageAlt: "Retrato editorial da lash designer Camille Rocha em seu ateliê",
      caption: "Camille Rocha, retrato fictício",
      note: "Personagem e imagem fictícias, criadas para esta demonstração."
    },

    /* ------------------------------------------------------- INFORMAÇÕES */
    info: {
      eyebrow: "05 — Visita",
      title: "Venha sem pressa.",
      intro:
        "O ateliê recebe uma pessoa por vez. Chegue com dez minutos de folga: o café já está passando.",
      hours: {
        label: "Horários",
        items: [
          { days: "Terça a sexta", time: "09h — 19h" },
          { days: "Sábado", time: "09h — 16h" },
          { days: "Domingo e segunda", time: "Fechado" }
        ]
      },
      location: {
        label: "Localização",
        venue: "Ateliê Maison Regard",
        address: "Rua das Acácias, 000 — Jardim Paulista",
        city: "São Paulo — SP",
        note: "Endereço fictício, criado para esta demonstração.",
        mapsHref: "https://maps.google.com/"
      },
      payments: {
        label: "Pagamento",
        items: ["Pix", "Cartão de crédito", "Débito", "Dinheiro"],
        note: "Parcelamento em até 3x sem juros, em demonstração."
      },
      social: {
        label: "Redes",
        items: [
          { label: "Instagram", handle: "@maisonregard.studio", href: "https://instagram.com/" }
        ]
      },
      phone: {
        label: "Telefone",
        value: "(11) 0000-0000",
        href: "tel:+551100000000",
        note: "Número fictício."
      }
    },

    /* --------------------------------------------------------- CONTATOS */
    /* Múltiplos WhatsApps: com 1 contato o CTA abre direto; com 2+ o site
       apresenta a seleção. Nunca há envio automático de mensagem. */
    contacts: {
      whatsapp: [
        {
          id: "camille",
          name: "Camille Rocha",
          role: "Lash & brow designer",
          number: "5511000000001",
          display: "(11) 00000-0001",
          message: "Olá, Camille! Vim pelo site da Maison Regard e gostaria de agendar um horário.",
          enabled: true
        },
        {
          id: "atelier",
          name: "Ateliê Maison Regard",
          role: "Recepção e horários",
          number: "5511000000002",
          display: "(11) 00000-0002",
          message: "Olá! Vim pelo site da Maison Regard e gostaria de informações sobre horários.",
          enabled: true
        }
      ],
      phones: [
        {
          id: "principal",
          name: "Ateliê",
          number: "+551100000000",
          display: "(11) 0000-0000",
          enabled: true
        }
      ]
    },

    /* --------------------------------------------------------- AGENDAMENTO */
    booking: {
      /* Com externalUrl preenchido, TODO CTA principal aponta para ele.
         Com externalUrl null, o CTA usa o WhatsApp configurado. */
      externalUrl: null,
      externalLabel: "Abrir agenda",
      ctaLabel: "Agendar meu momento",
      sheetTitle: "Com quem você quer falar?",
      sheetIntro:
        "Escolha um contato para abrir a conversa no WhatsApp. Nenhuma mensagem é enviada automaticamente.",
      sheetFooter:
        "Demonstração: os contatos são fictícios e nenhuma conversa real será iniciada.",
      successHint: "Abrindo o WhatsApp…",
      demoHint: "Ação simulada nesta demonstração."
    },

    /* ------------------------------------------------------ VISIBILIDADE */
    visibility: {
      quickLinks: true,
      services: true,
      gallery: true,
      professional: true,
      info: true,
      hours: true,
      location: true,
      payments: true,
      social: true,
      phone: true,
      whatsapp: true,
      demoNotice: true,
      plateCaption: true,
      mobileBookingBar: true
    }
  };
});
