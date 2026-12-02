# Adriano Vicentini Júnior — portfólio

Portfólio pessoal bilíngue (PT-BR / EN) construído com React, TypeScript e Tailwind CSS.
Apresenta o Doorpi como projeto principal, trabalhos selecionados, trajetória e atividade
pública do GitHub.

## Stack

- **Vite 8** + **React 19** + **TypeScript**
- **Tailwind CSS v4** (design system em `src/index.css`, dark mode por classe)
- **lucide-react** para ícones de interface e SVGs próprios para marcas
- Fontes **Space Grotesk** (títulos) e **Inter** (texto)
- Layout editorial com ações azuis no tema claro e calendário de contribuições em verde
- Sem biblioteca de animação, sem framework CSS extra

## Funcionalidades

- Tema claro/escuro persistido em `localStorage`, aplicado antes da primeira pintura
- Páginas estáticas em português (`/`) e inglês (`/en.html`), com troca de idioma por link
- Calendário de contribuições, commits e releases recentes e downloads do Description Localizer.
  Os dados vêm de um snapshot incluído no build.
- Currículo profissional em PDF em português e inglês, servido diretamente pelo site
- Layout responsivo, navegação por teclado, skip link e link ativo por seção
- SEO: conteúdo pré-renderizado, Open Graph, JSON-LD `ProfilePage` e, com `SITE_URL`,
  canonical, hreflang e sitemap
- Build portátil (`base: './'`) para GitHub Pages, domínio próprio ou preview local

## Scripts

```bash
npm install       # instala dependências
npm run dev       # servidor local (Vite)
npm run typecheck # checagem de tipos
npm run build     # typecheck + build de produção em dist/
npm run preview   # serve o build de produção
npm run sync:github # regenera src/data/github.json
```

## Atividade do GitHub

A API pública do REST limita 60 requisições por hora por IP e não expõe o gráfico de
contribuições. Por isso o site não chama a API no navegador:

1. `scripts/sync-github.mjs` consulta o GraphQL (calendário de contribuições) e o REST
   (eventos públicos, busca de commits e downloads dos arquivos `.pext` do Description Localizer).
2. O resultado é salvo em `src/data/github.json` e entra no build.
3. O workflow de produção roda a sincronização duas vezes por dia e antes dos builds.

O script usa uma consulta GraphQL por execução e limita as requisições REST a 24.
Os detalhes de commits já retornados pela busca são reaproveitados.

Para atualizar todas as informações localmente, use um token do GitHub. Sem token,
o script atualiza os eventos públicos e downloads e mantém o calendário salvo.

```bash
# PowerShell
$env:GITHUB_TOKEN = (gh auth token); npm run sync:github

# bash
GITHUB_TOKEN=$(gh auth token) npm run sync:github
```

No GitHub Actions, o workflow usa `secrets.GH_TOKEN` quando existir e cai para o
`GITHUB_TOKEN` padrão. Se uma consulta falhar no workflow, o site publicado continua
servindo o último build bem-sucedido.

## Estrutura

```
src/
  components/     # seções e componentes de UI
  content/        # dicionários pt.ts e en.ts (todo o texto do site)
  data/           # links, projetos, capturas do Doorpi e snapshot do GitHub
  hooks/          # cópia para clipboard e seção ativa
  lib/            # contexto de tema/idioma, assets e formatação de datas
  index.css       # design system Tailwind v4 + estilos de impressão
scripts/
  sync-github.mjs # atualiza o snapshot do GitHub
  prerender.mjs   # gera HTML e metadados para cada idioma
public/
  media/doorpi/   # capturas do app
  media/projects/ # imagens dos cards de projeto
  og.jpg          # imagem de compartilhamento (1200×630)
legacy/
  old-site-assets/ # imagens do site antigo preservadas fora do build
```

## Editando conteúdo

- **Textos**: `src/content/pt.ts` e `src/content/en.ts`. As duas versões precisam manter a
  mesma estrutura — `en.ts` é tipado a partir de `pt.ts`, então o TypeScript acusa campos
  faltando.
- **Projetos**: `src/data/projects.ts` (destaques, outros projetos, stack e links).
- **Links e e-mail**: `src/data/site.ts`.
- **Currículo**: substitua `public/adriano-vicentini-junior-curriculo.pdf` ou
  `public/adriano-vicentini-junior-resume.pdf` para atualizar o documento do idioma correspondente.
- **Imagens**: adicione em `public/media/...` e referencie com o helper `asset()` para
  respeitar o `base` do Vite.

## Deploy

Em `For-otten/inicio`, o código-fonte de produção fica em `site/` na branch `main`.
O workflow em `.github/workflows/deploy.yml` publica `site/dist/` usando o GitHub Actions
como origem do GitHub Pages. Ele roda a cada mudança no código de produção, em
execuções agendadas e pelo botão **Run workflow**.
O workflow usa o endereço HTTPS do GitHub Pages para gerar o sitemap e os metadados.
Em outras hospedagens, passe a URL pública completa na variável `SITE_URL` durante o build.

Como o `base` é relativo, o mesmo build funciona em:

- `https://<usuario>.github.io/<repo>/`
- `https://<dominio-personalizado>/`
- preview local via `npm run preview`

## Notas

- Capturas do Doorpi pertencem ao projeto Doorpi; a captura do Playnite foi usada apenas
  como ilustração do repositório da extensão.
- Se quiser dados de contribuições de repositórios privados, crie um token com escopo
  `read:user` e salve como secret `GH_TOKEN`.
