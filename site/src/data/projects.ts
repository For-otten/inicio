import { site } from './site'

export interface Project {
  id: ProjectId
  name: string
  year: string
  image: string
  stack: string[]
  links: {
    demo?: string
    repo?: string
    site?: string
  }
  featured?: boolean
}

export const projectIds = [
  'playnite',
  'doorpi-site',
  'animebacklog',
  'gamebacklog',
  'sptrans',
  'visionboard',
] as const

export type ProjectId = (typeof projectIds)[number]

export const featuredProjects: Project[] = [
  {
    id: 'playnite',
    name: 'Description Localizer',
    year: '2025 — 2026',
    image: 'media/projects/description-localizer.jpg',
    stack: ['C#', '.NET', 'Playnite SDK', 'Translation API'],
    links: {
      repo: site.playniteRepo,
    },
    featured: true,
  },
  {
    id: 'doorpi-site',
    name: 'Doorpi',
    year: '2026',
    image: 'media/projects/doorpi-site.jpg',
    stack: ['Astro', 'HTML/CSS', 'JavaScript', 'SEO', 'Accessibility'],
    links: {
      site: 'https://doorpi.github.io',
      repo: 'https://github.com/Doorpi/doorpi.github.io',
    },
    featured: true,
  },
]

export const otherProjects: Project[] = [
  {
    id: 'animebacklog',
    name: 'Anime Backlog',
    year: '2026',
    image: 'media/projects/animebacklog.jpg',
    stack: ['JavaScript', 'Jikan API', 'PWA', 'GitHub Gist'],
    links: {
      demo: 'https://for-otten.github.io/animebacklog/',
      repo: 'https://github.com/For-otten/animebacklog',
    },
  },
  {
    id: 'gamebacklog',
    name: 'Checkpoint · Game Backlog',
    year: '2026',
    image: 'media/projects/game-backlog.jpg',
    stack: ['JavaScript', 'Google Apps Script', 'PWA', 'Steam API'],
    links: {
      demo: 'https://for-otten.github.io/Game_backlog/',
      repo: 'https://github.com/For-otten/Game_backlog',
    },
  },
  {
    id: 'sptrans',
    name: 'A.G.I · SPTrans',
    year: '2023',
    image: 'media/projects/sptrans.jpg',
    stack: ['HTML', 'CSS', 'JavaScript', 'Figma', 'Django'],
    links: {
      demo: 'https://for-otten.github.io/Sistema-SPTRANS/index.html',
      repo: 'https://github.com/For-otten/Sistema-SPTRANS',
    },
  },
  {
    id: 'visionboard',
    name: 'Vision Board Gamer',
    year: '2025 — 2026',
    image: 'media/projects/vision-board.jpg',
    stack: ['HTML', 'CSS', 'JavaScript'],
    links: {
      demo: 'https://for-otten.github.io/vision-board-gamer/',
      repo: 'https://github.com/For-otten/vision-board-gamer',
    },
  },
]

export const doorpiShots = [
  { id: 'inicio', src: 'media/doorpi/inicio.webp', width: 1920, height: 1080 },
  { id: 'library', src: 'media/doorpi/library.webp', width: 1920, height: 1080 },
  { id: 'apps', src: 'media/doorpi/apps.webp', width: 1920, height: 1080 },
  { id: 'profiles', src: 'media/doorpi/profiles.webp', width: 1920, height: 1080 },
  { id: 'controls', src: 'media/doorpi/controls.webp', width: 1920, height: 1080 },
] as const

export type DoorpiShotId = (typeof doorpiShots)[number]['id']
