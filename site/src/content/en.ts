import type { Copy } from './types'

export const en: Copy = {
  meta: {
    lang: 'en',
    title: 'Adriano Vicentini Júnior | C#/.NET and front-end developer',
    description: 'Software developer in São Paulo working with C#/.NET and front-end. Creator of Doorpi for Windows and Description Localizer for Playnite.',
    switchLabel: 'Language',
    pt: 'PT',
    en: 'EN',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  nav: {
    primary: 'Main navigation',
    about: 'About',
    doorpi: 'Doorpi',
    work: 'Projects',
    experience: 'Experience',
    github: 'GitHub',
    contact: 'Contact',
  },
  common: {
    skipToContent: 'Skip to content',
    newTab: 'Opens in a new tab',
    demo: 'Demo',
    repo: 'Code',
    site: 'Website',
    download: 'Download',
    copyEmail: 'Copy email',
    copied: 'Copied',
    backToTop: 'Back to top',
    email: 'Email',
  },
  hero: {
    role: 'Software developer',
    location: 'São Paulo, Brazil',
    intro: 'I build Windows apps in C#/.NET and interfaces for the web.',
    links: {
      email: 'Email me',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      resume: 'Résumé (PDF, PT-BR)',
    },
  },
  about: {
    eyebrow: 'About',
    title: 'From front-end to C#',
    paragraphs: [
      'I started doing front-end and freelance work in 2020. By 2025, I was using Playnite to organize my games, and descriptions in my library often came in a language I didn’t use. When I couldn’t find a fix, I took the opportunity to learn C# and wrote Description Localizer to translate them.',
      'Seeing people download the extension encouraged me to tackle other things I wanted from PC gaming, like browsing my library with a controller and keeping separate saves for each profile. That’s how I started Doorpi in early 2026.',
    ],
    toolsTitle: 'Tools',
    groups: [
      {
        title: 'Windows',
        items: ['C#', '.NET 8', 'WPF', 'WebView2', 'Inno Setup'],
      },
      {
        title: 'Web',
        items: ['JavaScript', 'TypeScript', 'React', 'Astro', 'HTML and CSS'],
      },
      {
        title: 'Workflow',
        items: ['Git', 'GitHub Actions', 'Coding agents with review and testing'],
      },
    ],
  },
  doorpi: {
    eyebrow: 'Main project',
    title: 'Doorpi',
    tagline: 'A session manager for Windows',
    visit: 'Explore Doorpi',
    featuresTitle: 'Features',
    description:
      'I built Doorpi so I could pick a game with a controller in hand and resume where I left off, even on a shared PC. I develop the installer and update system alongside the interface and integrations.',
    features: [
      'Unified library across stores, local folders and emulators',
      'Controller navigation and configurable global shortcuts',
      'Steam achievements, playtime and per-profile saves',
      'Automatic updates, themes and optional Google Drive sync',
    ],
    meta: [
      { label: 'Role', value: 'Concept, design and development' },
      { label: 'Platform', value: 'Windows 10/11' },
      { label: 'Status', value: 'Public beta since June 2026' },
      { label: 'Stack', value: 'C#/.NET, WPF, WebView2, and JavaScript' },
    ],
    galleryLabel: 'Doorpi screens',
    shots: {
      inicio: 'Home',
      library: 'Library',
      apps: 'Apps',
      profiles: 'Profiles',
      controls: 'Controls',
    },
  },
  work: {
    title: 'Selected projects',
    featured: {
      playnite: {
        description:
          'My first C# extension translates descriptions in the Playnite library into seven languages, including Brazilian Portuguese, while preserving game titles.',
      },
      'doorpi-site': {
        description:
          'The official Doorpi website. I used Astro to publish static pages in Portuguese and English with social metadata, a sitemap, and structured data.',
      },
    },
    playniteDownloads: 'downloads of the extension packages on GitHub',
    websiteTitle: 'Doorpi website',
    otherTitle: 'Other projects',
    details: {
      animebacklog:
        'An anime watchlist using the Jikan API, synced through GitHub Gist and installable as a PWA.',
      gamebacklog:
        'A game backlog connected to Google Sheets, with Steam wishlist import and IGDB, RAWG and SteamGridDB integrations.',
      sptrans:
        'Front-end prototype for SPTrans’s internal A.G.I. system.',
      visionboard: 'A gaming goals board I made with my family.',
    },
    visit: 'Open',
  },
  experience: {
    title: 'Experience',
    items: [
      {
        period: '2026 — present',
        role: 'Creator and developer',
        company: 'Doorpi',
        type: 'Independent product',
        description:
          'I develop the app and website, manage releases, and follow up on issues reported on GitHub.',
        stack: [],
      },
      {
        period: '2023',
        role: 'Front-end developer',
        company: 'SPTrans',
        type: 'Freelance',
        description:
          'Front-end of the internal A.G.I system, from the Figma layout to a responsive implementation in HTML, CSS and JavaScript on top of a Django back-end.',
        stack: ['HTML', 'CSS', 'JavaScript', 'Figma', 'Django'],
      },
      {
        period: '2022',
        role: 'Front-end developer',
        company: 'Loop Consultoria',
        type: 'Freelance',
        description:
          'Reworked the registration page, focusing on clarity, responsiveness and less friction during form entry.',
        stack: ['HTML', 'CSS', 'JavaScript'],
      },
    ],
    education: {
      title: 'Education',
      items: [
        {
          title: 'Systems Analysis and Development',
          place: 'UNINTER',
          note: 'Logic, algorithms, computational mathematics and object-oriented programming.',
        },
        {
          title: 'Technical English',
          place: 'Self-taught',
          note: 'Daily reading and writing of documentation and code.',
        },
      ],
    },
  },
  github: {
    eyebrow: 'GitHub',
    title: 'Activity',
    stats: {
      contributions: 'contributions in 12 months',
    },
    heatmap: 'Last 12 months',
    commitsTitle: 'Recent commits and releases',
    viewProfile: 'Open profile',
    orgNote: 'I also maintain the Doorpi organization.',
    release: 'release',
    noCommits: 'No recent public events available.',
    updated: 'Data from',
    scroll: 'Scroll to see earlier months.',
    less: 'Less',
    more: 'More',
  },
  contact: {
    title: 'Contact',
    description:
      'I am open to projects, collaborations, and opportunities.',
    doorpiIssues: 'Report a Doorpi issue',
    emailCta: 'Send email',
    copyCta: 'Copy address',
    copied: 'Copied',
    socials: 'Also on',
    links: {
      linkedin: 'LinkedIn',
      github: 'GitHub',
      x: 'X',
      doorpi: 'Doorpi website',
    },
  },
  footer: {
    built: 'React, TypeScript and Tailwind CSS.',
    source: 'Source for this site',
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
  },
}
