/**
 * Builds the GitHub snapshot used by the site.
 *
 * The public REST API is rate limited per IP (60 req/h) and does not expose the
 * contribution calendar, so this script runs at build time with a token and
 * writes a static JSON file. Visitors never authenticate and never hit the API.
 *
 * Usage:
 *   GITHUB_TOKEN=... node scripts/sync-github.mjs
 *
 * GraphQL needs a token. The REST requests can also run without one.
 * Failed requests fall back to the last saved values.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const USER = 'For-otten'
const PLAYNITE_REPO = 'For-otten/DescriptionLocalizer-PlayniteExtension'
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'github.json')
const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN
const MAX_REST_REQUESTS = 24
let restRequests = 0
let restRateLimited = false

const LEVELS = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
}

const QUERY = `
  query ($login: String!) {
    user(login: $login) {
      createdAt
      followers { totalCount }
      repositories(privacy: PUBLIC, ownerAffiliations: OWNER) { totalCount }
      contributionsCollection {
        totalCommitContributions
        restrictedContributionsCount
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'adriano-vicentini-portfolio',
}

async function requestRest(url, token) {
  if (restRateLimited) throw new Error('GitHub REST rate limit reached')
  if (restRequests >= MAX_REST_REQUESTS) throw new Error('GitHub REST request budget reached')

  restRequests++
  const response = await fetch(url, {
    headers: token ? { ...headers, Authorization: `Bearer ${token}` } : headers,
    signal: AbortSignal.timeout(10_000),
  })

  if (response.status === 429 || response.headers.has('Retry-After') ||
      response.headers.get('X-RateLimit-Remaining') === '0') {
    restRateLimited = true
  }
  return response
}

async function fetchRest(path) {
  const url = `https://api.github.com${path}`
  let response = await requestRest(url, TOKEN)
  const forbidden = response.status === 403 ? await response.clone().text() : ''
  if (/rate limit/i.test(forbidden)) restRateLimited = true

  // A repository token may lack access to a public endpoint that allows guest requests.
  if (TOKEN && !restRateLimited &&
      ([401, 404].includes(response.status) || /Resource not accessible by integration/i.test(forbidden))) {
    response = await requestRest(url)
    if (response.status === 403 && /rate limit/i.test(await response.clone().text())) restRateLimited = true
  }
  if (!response.ok) throw new Error(`REST ${response.status} for ${path}`)
  return response.json()
}

async function fetchGraphql() {
  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { ...headers, Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: QUERY, variables: { login: USER } }),
    signal: AbortSignal.timeout(10_000),
  })

  if (!response.ok) throw new Error(`GraphQL ${response.status}`)

  const body = await response.json()
  if (body.errors?.length) throw new Error(body.errors[0].message)

  const user = body.data.user
  const calendar = user.contributionsCollection.contributionCalendar

  return {
    stats: {
      repos: user.repositories.totalCount,
      followers: user.followers.totalCount,
      since: user.createdAt,
    },
    contributions: {
      total: calendar.totalContributions,
      commits: user.contributionsCollection.totalCommitContributions,
      restricted: user.contributionsCollection.restrictedContributionsCount,
    },
    weeks: calendar.weeks.map((week) => ({
      days: week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: LEVELS[day.contributionLevel] ?? 0,
      })),
    })),
  }
}

function commitItem(repo, { sha, commit }, fallbackDate) {
  return {
    id: `${repo}@${sha}`,
    repo,
    message: commit?.message.split('\n')[0].trim() || sha.slice(0, 7),
    date: commit?.committer?.date ?? fallbackDate,
    url: `https://github.com/${repo}/commit/${sha}`,
    kind: 'commit',
  }
}

async function fetchActivityItems() {
  const query = new URLSearchParams({
    q: `author:${USER} is:public`,
    sort: 'committer-date',
    order: 'desc',
    per_page: '8',
  })
  const [events, results] = await Promise.all([
    fetchRest(`/users/${USER}/events/public?per_page=100`),
    fetchRest(`/search/commits?${query}`),
  ])
  const authored = results.items
    .filter(({ repository }) => repository.private === false)
    .map((result) => commitItem(result.repository.full_name, result))

  const items = new Map(authored.map((item) => [item.id, item]))
  const recent = events
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .filter(({ type, payload }) => {
      if (type === 'ReleaseEvent') return payload.action === 'published' && payload.release?.html_url
      return type === 'PushEvent' && payload.head
    })
    .slice(0, 8)

  // Search covers default branches. Check unlisted push heads for other branches.
  for (const event of recent) {
    const repo = event.repo.name
    if (event.type === 'ReleaseEvent') {
      const release = event.payload.release
      items.set(event.id, {
        id: event.id,
        repo,
        date: event.created_at,
        message: release.name || release.tag_name,
        url: release.html_url,
        kind: 'release',
      })
      continue
    }

    const sha = event.payload.head
    const id = `${repo}@${sha}`
    if (items.has(id)) continue
    const commit = await keepPrevious('Commit title', fetchRest(`/repos/${repo}/commits/${sha}`))
    items.set(id, commitItem(repo, commit ?? { sha }, event.created_at))
  }

  return [...items.values()]
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .slice(0, 8)
}

async function fetchPlaynite() {
  let downloads = 0
  for (let page = 1; ; page += 1) {
    const releases = await fetchRest(`/repos/${PLAYNITE_REPO}/releases?per_page=100&page=${page}`)
    for (const release of releases.filter((release) => !release.draft)) {
      for (const asset of release.assets) {
        if (asset.name.toLowerCase().endsWith('.pext')) downloads += asset.download_count
      }
    }
    if (releases.length < 100) return { downloads }
  }
}

function readPrevious() {
  try {
    return JSON.parse(readFileSync(OUT, 'utf8'))
  } catch {
    return null
  }
}

async function main() {
  const previous = readPrevious()
  const [activity, items, playnite] = await Promise.all([
    TOKEN ? keepPrevious('Contribution calendar', fetchGraphql()) : null,
    keepPrevious('Public activity', fetchActivityItems()),
    keepPrevious('Playnite downloads', fetchPlaynite()),
  ])

  if (process.argv.includes('--require-fresh') &&
      (!activity || !items || !playnite || restRateLimited || restRequests >= MAX_REST_REQUESTS)) {
    throw new Error('Could not refresh all GitHub data. The published snapshot will be retained.')
  }

  if (!activity && !previous) throw new Error('No contribution calendar available')
  if (!activity && !items && !playnite) return

  const payload = {
    ...previous,
    ...activity,
    user: USER,
    fetchedAt: activity ? new Date().toISOString() : previous.fetchedAt,
    items: items ?? previous?.items ?? [],
    playnite: playnite ?? previous?.playnite ?? null,
  }

  writeFileSync(OUT, `${JSON.stringify(payload, null, 2)}\n`, 'utf8')
  console.log(`[github] Snapshot saved: ${payload.contributions.total} contributions, ${payload.items.length} recent items, ${payload.playnite?.downloads ?? 'no'} Playnite downloads (${restRequests} REST requests).`)
}

async function keepPrevious(label, request) {
  try {
    return await request
  } catch (error) {
    console.warn(`[github] ${label} unavailable: ${error.message}. Using the saved data.`)
    return null
  }
}

await main()
