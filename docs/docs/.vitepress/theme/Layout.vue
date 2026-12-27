<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import HomeView from './components/HomeView.vue'
import { pageHref } from './useSearch'
import PageMeta from './components/PageMeta.vue'
import ReadingProgress from './components/ReadingProgress.vue'
import SearchButton from './components/SearchButton.vue'
import SearchDialog from './components/SearchDialog.vue'
import Icon from './components/Icon.vue'

const Layout = DefaultTheme.Layout
const { frontmatter } = useData()
const isHome = () => frontmatter.value.layout === 'home'
</script>

<template>
  <Layout>
    <template #layout-top>
      <ReadingProgress />
      <SearchDialog />
    </template>

    <template #nav-bar-content-before>
      <SearchButton />
    </template>

    <template #nav-screen-content-after>
      <div class="NavScreen__quick">
        <a :href="pageHref('/materials')"><Icon name="layers" :size="16" /> Browse materials</a>
        <a :href="pageHref('/decision-support/faq/exam-questions')"><Icon name="cap" :size="16" /> Exam FAQ</a>
        <a :href="pageHref('/syllabus')"><Icon name="list" :size="16" /> Syllabus</a>
      </div>
    </template>

    <template #home-hero-before>
      <HomeView v-if="isHome()" />
    </template>

    <template #doc-before>
      <PageMeta />
    </template>

    <template #layout-bottom>
      <footer id="study-material-disclaimer" class="StudyDisclaimer" aria-labelledby="study-disclaimer-heading">
        <div class="StudyDisclaimer__content">
          <h2 id="study-disclaimer-heading">Study material disclaimer</h2>
          <p>
            I put this site together to help me prepare for my exams. Some resources are lecture notes
            and slides from my professors or other sources. I do not own those original materials.
            They belong to their respective rights holders. Some of the study notes were expanded
            or refined with AI assistance.
          </p>
          <p>
            This is an unofficial study aid. The notes may contain errors or omissions. Please check
            important details against the official syllabus, lecture materials, or your instructor's
            guidance. Use these notes at your own discretion. I make no guarantee of accuracy or
            completeness and take no responsibility for outcomes from relying on them.
          </p>
        </div>
      </footer>
    </template>
  </Layout>
</template>
