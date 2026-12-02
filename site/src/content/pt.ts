export const pt = {
  meta: {
    lang: 'pt-BR',
    title: 'Adriano Vicentini Júnior | Desenvolvedor C#/.NET e front-end',
    description: 'Desenvolvedor de software em São Paulo, com foco em C#/.NET e front-end. Criador do Doorpi para Windows e do Description Localizer para Playnite.',
    switchLabel: 'Idioma',
    pt: 'PT',
    en: 'EN',
    themeToLight: 'Ativar tema claro',
    themeToDark: 'Ativar tema escuro',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
  },
  nav: {
    primary: 'Navegação principal',
    about: 'Sobre',
    doorpi: 'Doorpi',
    work: 'Projetos',
    experience: 'Experiência',
    github: 'GitHub',
    contact: 'Contato',
  },
  common: {
    skipToContent: 'Ir para o conteúdo',
    newTab: 'Abre em uma nova aba',
    demo: 'Demo',
    repo: 'Código',
    site: 'Site',
    download: 'Download',
    copyEmail: 'Copiar e-mail',
    copied: 'Copiado',
    backToTop: 'Voltar ao topo',
    email: 'E-mail',
  },
  hero: {
    role: 'Desenvolvedor de software',
    location: 'São Paulo, Brasil',
    intro: 'Desenvolvo aplicativos para Windows em C#/.NET e interfaces para a web.',
    links: {
      email: 'Enviar e-mail',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      resume: 'Currículo (PDF)',
    },
  },
  about: {
    eyebrow: 'Sobre',
    title: 'Do front-end ao C#',
    paragraphs: [
      'Comecei em 2020 com front-end e projetos freelance. Em 2025, eu usava o Playnite para organizar meus jogos e as descrições da biblioteca frequentemente vinham em outro idioma. Como não encontrei uma solução, aproveitei para aprender C# e criei o Description Localizer, uma extensão para traduzir essas descrições.',
      'Ver a extensão ganhar downloads me animou a resolver outras coisas que faziam falta quando eu jogava no PC, como navegar pela biblioteca com o controle e manter os saves separados por perfil. Foi assim que comecei o Doorpi no início de 2026.',
    ],
    toolsTitle: 'Ferramentas',
    groups: [
      {
        title: 'Windows',
        items: ['C#', '.NET 8', 'WPF', 'WebView2', 'Inno Setup'],
      },
      {
        title: 'Web',
        items: ['JavaScript', 'TypeScript', 'React', 'Astro', 'HTML e CSS'],
      },
      {
        title: 'Fluxo de trabalho',
        items: ['Git', 'GitHub Actions', 'Agentes de código com revisão e testes'],
      },
    ],
  },
  doorpi: {
    eyebrow: 'Projeto principal',
    title: 'Doorpi',
    tagline: 'Gerenciador de sessões para Windows',
    visit: 'Conhecer o Doorpi',
    featuresTitle: 'Recursos',
    description:
      'Criei o Doorpi para escolher o que jogar com o controle na mão e retomar de onde parei, mesmo em um PC compartilhado. Além da interface e das integrações, desenvolvo o instalador e o sistema de atualizações.',
    features: [
      'Biblioteca unificada com jogos de lojas, pastas locais e emuladores',
      'Navegação por controle e atalhos globais configuráveis',
      'Conquistas Steam, tempo de jogo e saves por perfil',
      'Atualização automática, temas e sincronização opcional com Google Drive',
    ],
    meta: [
      { label: 'Papel', value: 'Idealização, design e desenvolvimento' },
      { label: 'Plataforma', value: 'Windows 10/11' },
      { label: 'Status', value: 'Beta pública desde junho de 2026' },
      { label: 'Stack', value: 'C#/.NET, WPF, WebView2 e JavaScript' },
    ],
    galleryLabel: 'Telas do Doorpi',
    shots: {
      inicio: 'Início',
      library: 'Biblioteca',
      apps: 'Aplicativos',
      profiles: 'Perfis',
      controls: 'Controles',
    },
  },
  work: {
    title: 'Projetos selecionados',
    featured: {
      playnite: {
        description:
          'Minha primeira extensão em C#. Ela traduz as descrições da biblioteca do Playnite para sete idiomas, incluindo português brasileiro, e mantém os títulos dos jogos.',
      },
      'doorpi-site': {
        description:
          'Site oficial do Doorpi. Usei Astro para publicar páginas estáticas em português e inglês, com metadados de compartilhamento, sitemap e dados estruturados.',
      },
    },
    playniteDownloads: 'downloads dos pacotes da extensão no GitHub',
    websiteTitle: 'Site do Doorpi',
    otherTitle: 'Outros projetos',
    details: {
      animebacklog:
        'Watchlist de animes com dados da API Jikan, sincronização via GitHub Gist e instalação como PWA.',
      gamebacklog:
        'Backlog de jogos conectado ao Google Sheets, com importação da wishlist Steam e integrações com IGDB, RAWG e SteamGridDB.',
      sptrans:
        'Protótipo do front-end do sistema interno A.G.I. da SPTrans.',
      visionboard: 'Quadro de metas de jogos que montei com a minha família.',
    },
    visit: 'Abrir',
  },
  experience: {
    title: 'Experiência',
    items: [
      {
        period: '2026 — hoje',
        role: 'Criador e desenvolvedor',
        company: 'Doorpi',
        type: 'Produto independente',
        description:
          'Desenvolvo o aplicativo e o site, cuido das releases e acompanho os problemas relatados no GitHub.',
        stack: [],
      },
      {
        period: '2023',
        role: 'Desenvolvedor front-end',
        company: 'SPTrans',
        type: 'Freelance',
        description:
          'Front-end do sistema interno A.G.I, do layout no Figma à implementação responsiva em HTML, CSS e JavaScript sobre um back-end Django.',
        stack: ['HTML', 'CSS', 'JavaScript', 'Figma', 'Django'],
      },
      {
        period: '2022',
        role: 'Desenvolvedor front-end',
        company: 'Loop Consultoria',
        type: 'Freelance',
        description:
          'Atualização da página de cadastros, com foco em clareza, responsividade e menos atrito no preenchimento.',
        stack: ['HTML', 'CSS', 'JavaScript'],
      },
    ],
    education: {
      title: 'Formação',
      items: [
        {
          title: 'Análise e Desenvolvimento de Sistemas',
          place: 'UNINTER',
          note: 'Lógica, algoritmos, matemática computacional e orientação a objetos.',
        },
        {
          title: 'Inglês técnico',
          place: 'Autodidata',
          note: 'Leitura e escrita de documentação e código no dia a dia.',
        },
      ],
    },
  },
  github: {
    eyebrow: 'GitHub',
    title: 'Atividade',
    stats: {
      contributions: 'contribuições em 12 meses',
    },
    heatmap: 'Últimos 12 meses',
    commitsTitle: 'Commits e releases recentes',
    viewProfile: 'Abrir perfil',
    orgNote: 'Também mantenho a organização do Doorpi.',
    release: 'release',
    noCommits: 'Sem eventos públicos recentes disponíveis.',
    updated: 'Dados de',
    scroll: 'Deslize para ver os meses anteriores.',
    less: 'Menos',
    more: 'Mais',
  },
  contact: {
    title: 'Contato',
    description:
      'Estou aberto a projetos, colaborações e oportunidades.',
    doorpiIssues: 'Reportar um problema no Doorpi',
    emailCta: 'Enviar e-mail',
    copyCta: 'Copiar endereço',
    copied: 'Copiado',
    socials: 'Também estou em',
    links: {
      linkedin: 'LinkedIn',
      github: 'GitHub',
      x: 'X',
      doorpi: 'Site do Doorpi',
    },
  },
  footer: {
    built: 'React, TypeScript e Tailwind CSS.',
    source: 'Código deste site',
    rights: 'Todos os direitos reservados.',
    backToTop: 'Voltar ao topo',
  },
}
