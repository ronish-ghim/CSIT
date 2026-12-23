import { defineConfig } from 'vitepress'
import mermaid from 'markdown-it-mermaid'

// https://vitepress.vuejs.org/config/app-configs
export default defineConfig({
  title: 'Decision Support System',
  description: 'Course notes, FAQ, and exam preparation for DSS',
  lang: 'en-US',
  
  // Base for GitHub Pages (change if your repo name is different)
  base: '/Decision_Support_System/',

  // Enable Mermaid diagrams via markdown-it-mermaid
  markdown: {
    config: (md) => {
      md.use(mermaid.default || mermaid)
    }
  },

  themeConfig: {
    // Site logo
    logo: '/logo.svg',
    
    // Navigation bar
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Units', link: '/units/unit-1' },
      { text: 'FAQ / Exam Prep', link: '/faq/exam-questions' },
      { text: 'Resources', link: '/resources/pdfs' }
    ],

    // Sidebar navigation
    sidebar: {
      '/units/': [
        {
          text: 'Unit 1: Business Decision Making',
          link: '/units/unit-1',
          items: [
            { text: 'Overview', link: '/units/unit-1' },
            { text: 'Key Concepts', link: '/units/unit-1#key-concepts' },
            { text: 'Decision Models', link: '/units/unit-1#decision-models' }
          ]
        },
        {
          text: 'Unit 2: Designing, Developing & Evaluating DSS',
          link: '/units/unit-2',
          items: [
            { text: 'Overview', link: '/units/unit-2' },
            { text: 'DSS Development Life Cycle', link: '/units/unit-2#dss-development-life-cycle' },
            { text: 'Evaluation Methods', link: '/units/unit-2#evaluation-methods' }
          ]
        },
        {
          text: 'Unit 3: Building DSS',
          link: '/units/unit-3',
          items: [
            { text: 'Overview', link: '/units/unit-3' },
            { text: 'Architecture', link: '/units/unit-3#architecture' },
            { text: 'Components', link: '/units/unit-3#components' }
          ]
        },
        {
          text: 'Unit 4: Expert Systems',
          link: '/units/unit-4',
          items: [
            { text: 'Overview', link: '/units/unit-4' },
            { text: 'Components', link: '/units/unit-4#components' },
            { text: 'Knowledge Representation', link: '/units/unit-4#knowledge-representation' }
          ]
        },
        {
          text: 'Unit 5: Fuzzy Expert Systems',
          link: '/units/unit-5',
          items: [
            { text: 'Overview', link: '/units/unit-5' },
            { text: 'Fuzzy Logic Controller (FLC)', link: '/units/unit-5#fuzzy-logic-controller-flc' },
            { text: 'Mamdani FIS', link: '/units/unit-5#mamdani-fuzzy-inference-system' },
            { text: 'Takagi-Sugeno FIS', link: '/units/unit-5#takagi-sugeno-ts-fuzzy-model' },
            { text: 'Comparison', link: '/units/unit-5#comparison' }
          ]
        }
      ],
      '/faq/': [
        {
          text: 'Exam Preparation',
          items: [
            { text: 'Exam Questions & Answers', link: '/faq/exam-questions' },
            { text: 'Quick Revision', link: '/faq/exam-questions#quick-exam-revision' },
            { text: 'Strategic Impact Grid', link: '/faq/exam-questions#strategic-impact-grid' }
          ]
        }
      ],
      '/resources/': [
        {
          text: 'Course Resources',
          items: [
            { text: 'PDF Downloads', link: '/resources/pdfs' },
            { text: 'Unit 1 PDF', link: '/resources/pdfs#unit-1' },
            { text: 'Unit 2 PDF', link: '/resources/pdfs#unit-2' },
            { text: 'Unit 3 PDF', link: '/resources/pdfs#unit-3' },
            { text: 'Unit 4 PDF', link: '/resources/pdfs#unit-4' },
            { text: 'Unit 5 PDF', link: '/resources/pdfs#unit-5' }
          ]
        }
      ]
    },

    // Social links
    socialLinks: [
      { icon: 'github', link: 'https://github.com/yourusername/decision-support-system' }
    ],

    // Footer
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2024 Decision Support System Course Notes'
    },

    // Search
    search: {
      provider: 'local'
    },

    // Edit link
    editLink: {
      pattern: 'https://github.com/yourusername/decision-support-system/edit/main/docs/docs/:path',
      text: 'Edit this page on GitHub'
    },

    // Last updated
    lastUpdated: true,
    lastUpdatedText: 'Last Updated'
  },

  // Head metadata
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#3c8772' }],
    ['meta', { property: 'og:title', content: 'Decision Support System - Course Notes' }],
    ['meta', { property: 'og:description', content: 'Course notes, FAQ, and exam preparation for DSS' }],
    ['meta', { property: 'og:type', content: 'website' }]
  ]
})