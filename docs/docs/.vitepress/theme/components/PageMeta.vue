<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { studyIndex } from 'virtual:study-index'
import Icon from './Icon.vue'
import { pageHref } from '../useSearch'

const { frontmatter, page } = useData()

const courseKey = computed(() => frontmatter.value.courseKey || 'general')
const courseName = computed(() => frontmatter.value.courseName || '')
const courseLink = computed(() => {
  const key = courseKey.value
  if (key === 'advanced-db') return '/advanced-db/unit-1'
  if (key === 'cloud-computing') return '/cloud-computing/unit-1'
  if (key === 'decision-support') return '/decision-support/unit-1'
  return '/materials'
})
const priority = computed(() => frontmatter.value.priority || '')
const title = computed(() => page.value.title || '')

interface SourceChip {
  label: string
  href?: string
  isFile: boolean
}

const sources = computed<SourceChip[]>(() => {
  const raw = String(frontmatter.value.source || '')
  if (!raw) return []

  const files = [...raw.matchAll(/[A-Za-z0-9_.\- ()]+\.(?:pdf|pptx?)/gi)].map(m => m[0].trim())
  const chips: SourceChip[] = files.map(name => {
    const entry = studyIndex.find(e => e.fileType !== 'MD' && e.source.toLowerCase() === name.toLowerCase())
    return { label: name, href: entry ? pageHref(entry.route) : undefined, isFile: true }
  })

  if (!chips.length) {
    chips.push({ label: raw.replace(/^`+|`+$/g, '').trim(), isFile: false })
  }
  return chips
})
</script>

<template>
  <div v-if="title" class="PageMeta">
    <nav class="PageMeta__crumbs" aria-label="Breadcrumb">
      <a :href="pageHref('/')">Home</a>
      <Icon name="chevron-right" :size="13" />
      <a v-if="courseName && courseKey !== 'general'" :href="pageHref(courseLink)">{{ courseName }}</a>
      <Icon v-if="courseName && courseKey !== 'general'" name="chevron-right" :size="13" />
      <span aria-current="page">{{ title }}</span>
    </nav>
    <div v-if="priority || sources.length" class="PageMeta__tags">
      <span v-if="priority" class="PriorityBadge" :class="`p-${priority.toLowerCase().replace(' ', '-')}`">
        <Icon name="flame" :size="13" /> {{ priority }} priority
      </span>
      <template v-for="(s, i) in sources" :key="i">
        <a v-if="s.href" class="SourceChip" :href="s.href" target="_blank" rel="noopener noreferrer">
          <Icon name="file" :size="13" /> {{ s.label }} <Icon name="external" :size="12" />
        </a>
        <span v-else class="SourceChip">
          <Icon :name="s.isFile ? 'file' : 'folder'" :size="13" /> {{ s.label }}
        </span>
      </template>
    </div>
  </div>
</template>
