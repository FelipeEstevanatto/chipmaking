import { sidebar } from './theme/navigation'
import { defineConfig } from 'vitepress'
import type { DefaultTheme } from 'vitepress'
import { execSync } from 'node:child_process'
import { glossaryTooltips } from './glossary-tooltips'
import { stripMathStyles } from './math-styles'

/**
 * Single source of truth for the GitHub Pages subpath. VitePress rewrites Markdown links and theme
 * asset URLs with it, but **not** raw `head` tags - so those have to be prefixed by hand.
 */
const base = '/chipmaking/'

const repoUrl = 'https://github.com/FelipeEstevanatto/chipmaking'

/** The author, credited in the footer of every page and in the `author` meta tag. */
const author = { name: 'Felipe Estevanatto', url: 'https://github.com/FelipeEstevanatto' }

/**
 * Where the site is published, without the subpath (`base` carries that). The social tags are the one
 * place VitePress does not rewrite `base`, so they are the only place the absolute URL is spelled
 * out: this is the line to change if the site ever moves to a custom domain.
 */
const siteUrl = 'https://felipeestevanatto.github.io'

/** Runs a git command from the project root; returns '' when git (or the repo) is unavailable. */
function git(command: string): string {
  try {
    return execSync(command, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
  } catch {
    return ''
  }
}

/**
 * Provenance for the site footer. Resolved once in Node when this config loads, then inlined into
 * the client bundle through Vite's `define` - the footer stays a static string with no runtime cost
 * and no filesystem access from the browser.
 *
 * GitHub Actions exports `GITHUB_SHA`/`GITHUB_REF_NAME`, so a shallow CI checkout needs no git call
 * at all; the fallbacks are for local `bun run build` and for `bun run dev`.
 */
const buildInfo = {
  repo: repoUrl,
  author: author.name,
  authorUrl: author.url,
  sha: process.env.GITHUB_SHA || git('git rev-parse HEAD'),
  ref: process.env.GITHUB_REF_NAME || git('git rev-parse --abbrev-ref HEAD'),
  // Commit date, so a rebuild of an unchanged commit keeps the same stamp. Falls back to build time.
  date: (git('git log -1 --format=%cI') || new Date().toISOString()).slice(0, 10),
}

const buildInfoForClient = {
  ...buildInfo,
  shortSha: buildInfo.sha ? buildInfo.sha.slice(0, 7) : '',
  commitUrl: buildInfo.sha ? `${repoUrl}/commit/${buildInfo.sha}` : repoUrl,
  repoLabel: repoUrl.replace(/^https?:\/\/github\.com\//, ''),
}

const shared = {
  base,
  appearance: true,
  head: [
    ['link', { rel: 'icon', href: `${base}favicon.svg` }],
    ['meta', { name: 'author', content: author.name }],
  ],
} as const

/** Root-level `themeConfig.search` is required - VitePress builds the index from here (not locale-only). */
const localSearch: { provider: 'local'; options: DefaultTheme.LocalSearchOptions } = {
  provider: 'local',
  options: {
    detailedView: true,
    locales: {
      root: {
        translations: {
          button: {
            buttonText: 'Buscar',
            buttonAriaLabel: 'Buscar no site',
          },
          modal: {
            noResultsText: 'Nenhum resultado para',
            resetButtonTitle: 'Limpar',
            backButtonTitle: 'Voltar',
            displayDetails: 'Mostrar lista detalhada',
            footer: {
              selectText: 'selecionar',
              navigateText: 'navegar',
              closeText: 'fechar',
            },
          },
        },
      },
      en: {
        translations: {
          button: {
            buttonText: 'Search',
            buttonAriaLabel: 'Search docs',
          },
          modal: {
            noResultsText: 'No results for',
            resetButtonTitle: 'Clear search',
            backButtonTitle: 'Back',
            displayDetails: 'Show detailed list',
            footer: {
              selectText: 'to select',
              navigateText: 'to navigate',
              closeText: 'to close',
            },
          },
        },
      },
    },
  },
}

const ptTheme: DefaultTheme.Config = {
  logo: '/favicon.svg',
  nav: [
    { text: 'Introdução', link: '/introducao' },
    { text: 'Glossário', link: '/glossario' },
    { text: 'Referências', link: '/referencias' },
  ],
  sidebar: sidebar('pt'),
  outline: { level: [2, 3], label: 'Nesta página' },
  docFooter: { prev: false, next: false },
}

const enTheme: DefaultTheme.Config = {
  logo: '/favicon.svg',
  nav: [
    { text: 'Introduction', link: '/en/introducao' },
    { text: 'Glossary', link: '/en/glossario' },
    { text: 'References', link: '/en/referencias' },
  ],
  sidebar: sidebar('en'),
  outline: { level: [2, 3], label: 'On this page' },
  docFooter: { prev: false, next: false },
}

export default defineConfig({
  ...shared,
  markdown: {
    // Equations are delimited with $...$ and $$...$$ and typeset by MathJax at build time. MathJax
    // renders to self-contained SVG, so no JavaScript or webfont reaches the client.
    //
    // This is also the only way the equations survive: markdown-it's inline escape rule strips the
    // backslash from \, \; \[ \] and every other punctuation escape, so a \[ ... \] equation
    // arrived at the page as [ ... ] with the thin spaces turned into commas.
    math: true,
    // Adds the first-use expansion tooltip to glossary terms across every chapter; see
    // glossary-tooltips.ts.
    config: (md) => {
      // VitePress installs the math plugin before calling this, which is what lets the wrapper find
      // its renderer rules.
      md.use(stripMathStyles)
      md.use(glossaryTooltips)
    },
  },
  vite: {
    plugins: [{
      name: 'guard-vitepress-outline',
      enforce: 'pre',
      transform(code, id) {
        // VitePress 1.6 queues both a frame and a trailing scroll callback.
        // Either can run after Back has unmounted the chapter outline.
        if (!id.endsWith('/vitepress/dist/client/theme-default/composables/outline.js')) return
        const signature = 'function useActiveAnchor(container, marker)'
        const callback = 'function setActiveLink() {'
        if (!code.includes(signature) || !code.includes(callback)) {
          this.warn('Recheck the outline lifecycle guard for this VitePress version.')
          return
        }
        return code.replace(callback, callback + ' if (!container.value || !marker.value) return;')
      },
    }],
    define: {
      // Read by theme/BuildFooter.vue; see buildInfoForClient above.
      __BUILD_INFO__: JSON.stringify(buildInfoForClient),
    },
  },
  /**
   * The social tags, which VitePress does not derive from the frontmatter. Without them a shared
   * link arrives as a bare URL: no title, no summary and no picture, on the one page shape people
   * actually pass around.
   */
  transformHead({ title, description, pageData }) {
    const relative = pageData.relativePath
    const isEnglish = relative.startsWith('en/')
    const slug = relative
      .replace(/^en\//, '')
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '')
    const url = `${siteUrl}${base}${isEnglish ? 'en/' : ''}${slug ? slug + '.html' : ''}`
    const image = `${siteUrl}${base}og.jpg`
    const locale = isEnglish ? 'en_US' : 'pt_BR'
    return [
      ['meta', { property: 'og:type', content: 'article' }],
      ['meta', { property: 'og:site_name', content: isEnglish ? 'Silicon - Chip Making' : 'Silício - Chip Making' }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:image', content: image }],
      ['meta', { property: 'og:image:width', content: '1200' }],
      ['meta', { property: 'og:image:height', content: '630' }],
      ['meta', { property: 'og:locale', content: locale }],
      ['meta', { property: 'og:locale:alternate', content: isEnglish ? 'pt_BR' : 'en_US' }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: description }],
      ['meta', { name: 'twitter:image', content: image }],
    ]
  },
  themeConfig: {
    search: localSearch,
  },
  locales: {
    root: {
      label: 'Português',
      lang: 'pt-BR',
      title: 'Silício - Chip Making',
      description:
        'Da mineração de quartzo aos transistores GAA: cadeia do silício para solar e semicondutores.',
      themeConfig: ptTheme,
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'Silicon - Chip Making',
      description: 'From quartz mining to GAA transistors: the silicon supply chain.',
      themeConfig: enTheme,
    },
  },
})
