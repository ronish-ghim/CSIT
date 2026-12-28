import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'
import { katexPlugin } from './plugins/katex'
import { courseFromPath, extractPageMeta, extractUnitPriorities, getUnitPriority, studyIndexPlugin } from './plugins/study-index'

const srcDir = fileURLToPath(new URL('..', import.meta.url))
const unitPriorities = extractUnitPriorities(srcDir)

// https://vitepress.vuejs.org/config/app-configs
export default withMermaid(defineConfig({
  title: 'CSIT 8th Semester',
  description: 'Course notes, lab guides, and exam preparation for Advanced Database, Cloud Computing, and Decision Support System',
  lang: 'en-US',

  // Base for GitHub Pages (repository name)
  base: '/CSIT/',

  // Allow out-of-root resource links that aren't part of the VitePress site
  ignoreDeadLinks: true,

  scrollOffset: '.VPNavBar',

  // Render $...$ and $$...$$ as typeset math (subscripts, π, σ, ⨝, etc.)
  markdown: {
    config(md) {
      katexPlugin(md as any)
    }
  },

  // Attach course/priority/source metadata from unit headers without rewriting every page
  transformPageData(pageData) {
    const { key, label } = courseFromPath(pageData.relativePath)
    const meta = extractPageMeta(srcDir, pageData.relativePath)
    const priority = pageData.frontmatter.priority || meta.priority || getUnitPriority(unitPriorities, pageData.relativePath)
    return {
      frontmatter: {
        ...pageData.frontmatter,
        courseKey: key,
        courseName: meta.course || label,
        ...(priority ? { priority } : {}),
        ...(meta.source ? { source: meta.source } : {})
      }
    }
  },

  // Mermaid 11 depends on fastdom UMD files; pre-bundle them so Vite dev exposes default exports
  vite: {
    plugins: [studyIndexPlugin(srcDir)],
    optimizeDeps: {
      include: ['fastdom', 'fastdom/extensions/fastdom-promised.js']
    }
  },

  themeConfig: {
    // Site logo
    logo: '/logo.svg',
    
    // Navigation bar
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Browse', link: '/materials' },
      { text: 'Advanced Database', link: '/advanced-db/unit-1' },
      { text: 'Cloud Computing', link: '/cloud-computing/unit-1' },
      { text: 'Decision Support System', link: '/decision-support/unit-1' },
      { text: 'Syllabus', link: '/syllabus' }
    ],

    // Sidebar navigation - organized by course
    sidebar: {
      '/advanced-db/': [
        {
          text: 'Advanced Database',
          items: [
            { text: 'Unit 1: EER Model', link: '/advanced-db/unit-1' },
            { text: 'Unit 2: Object & Object-Relational DB', link: '/advanced-db/unit-2' },
            { text: 'Unit 3: Query Processing & Optimization', link: '/advanced-db/unit-3' },
            { text: 'Unit 4: Distributed Database', link: '/advanced-db/unit-4' },
            { text: 'Unit 5: Advanced Database Models', link: '/advanced-db/unit-5' },
            { text: 'Lab Sheets', link: '/advanced-db/lab' },
            { text: 'Heuristic Query Optimization', link: '/advanced-db/heuristic-optimization' }
          ]
        }
      ],
      '/cloud-computing/': [
        {
          text: 'Cloud Computing',
          items: [
            { text: 'Unit 1: Introduction to Cloud Computing', link: '/cloud-computing/unit-1' },
            { text: 'Unit 2: Cloud Computing Architecture', link: '/cloud-computing/unit-2' },
            { text: 'Unit 3: Cloud Virtualization Technology', link: '/cloud-computing/unit-3' },
            { text: 'Unit 4: Cloud Programming Models', link: '/cloud-computing/unit-4' },
            { text: 'Unit 5: Cloud Security', link: '/cloud-computing/unit-5' },
            { text: 'Unit 6: Cloud Platforms & Applications', link: '/cloud-computing/unit-6' },
            { text: 'Lab Resources', link: '/cloud-computing/lab' },
            { text: 'Syllabus', link: '/cloud-computing/syllabus' }
          ]
        }
      ],
      '/decision-support/': [
        {
          text: 'Decision Support System',
          items: [
            { text: 'Unit 1: Business Decision Making', link: '/decision-support/unit-1' },
            { text: 'Unit 2: DSS Development & Evaluation', link: '/decision-support/unit-2' },
            { text: 'Unit 3: Building DSS', link: '/decision-support/unit-3' },
            { text: 'Unit 4: Expert Systems', link: '/decision-support/unit-4' },
            { text: 'Unit 5: Fuzzy Expert Systems', link: '/decision-support/unit-5' },
            { text: 'Exam FAQ', link: '/decision-support/faq/exam-questions' },
            { text: 'Syllabus', link: '/decision-support/syllabus' },
            { text: 'PDF Resources', link: '/decision-support/resources/pdfs' }
          ]
        }
      ]
    },

    // Social links
    socialLinks: [
      { icon: 'github', link: 'https://github.com/ronish-ghim/CSIT' }
    ],

    // Edit link
    editLink: {
      pattern: 'https://github.com/ronish-ghim/CSIT/edit/main/docs/docs/:path',
      text: 'Edit this page on GitHub'
    },

    // Last updated
    lastUpdated: true,
    lastUpdatedText: 'Last Updated'
  },

  // Head metadata
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/CSIT/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#1D5B79' }],
    ['meta', { property: 'og:title', content: 'CSIT 8th Semester - Course Notes' }],
    ['meta', { property: 'og:description', content: 'Advanced Database, Cloud Computing, Decision Support System' }],
    ['meta', { property: 'og:type', content: 'website' }]
  ]
}))