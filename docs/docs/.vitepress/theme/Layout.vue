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
            These study notes are prepared solely for educational and reference purposes. Every
            effort has been made to ensure the accuracy and reliability of the information provided.
            However, these notes may contain errors, omissions, or outdated information.
          </p>
          <p>
            I prepared this unofficial study site for my own exam preparation. Some resources are
            lecture notes and slides from my professors or other sources and belong to their
            respective rights holders. Some of the study notes were expanded or refined with AI assistance.
          </p>
          <p>
            Students are encouraged to use these materials as supplementary learning resources and
            refer to textbooks, official sources, and other recommended materials for a more
            comprehensive understanding.
          </p>
          <p>
            The author does not claim that these notes are a substitute for official textbooks,
            academic guidance, or institutional materials. Please respect the rights of the original
            authors and obtain permission from the relevant rights holder where required before
            reproducing, redistributing, or commercially using the materials.
          </p>
          <p><strong>Thank you for respecting the effort and hard work behind these materials.</strong></p>
        </div>
      </footer>
    </template>
  </Layout>
</template>
