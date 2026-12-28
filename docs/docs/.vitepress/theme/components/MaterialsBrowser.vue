<script setup lang="ts">
import { computed, ref } from 'vue'
import { studyIndex } from 'virtual:study-index'
import Icon from './Icon.vue'
import { pageHref } from '../useSearch'

const course = ref('all')
const type = ref('all')
const query = ref('')
const sort = ref('featured')

const courses = [
  { key: 'all', label: 'All courses' },
  { key: 'advanced-db', label: 'Advanced Database' },
  { key: 'cloud-computing', label: 'Cloud Computing' },
  { key: 'decision-support', label: 'Decision Support System' }
]

const types = [
  { key: 'all', label: 'All types' },
  { key: 'Unit', label: 'Units' },
  { key: 'Lab', label: 'Labs' },
  { key: 'Exam Prep', label: 'Exam prep' },
  { key: 'Syllabus', label: 'Syllabus' },
  { key: 'Guide', label: 'Guides' },
  { key: 'PDF Downloads', label: 'Download index' },
  { key: 'PDF', label: 'PDFs' },
  { key: 'PPTX', label: 'Slides' }
]

const priorityOrder: Record<string, number> = { 'Very High': 0, High: 1, Medium: 2 }

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  const list = studyIndex.filter(e => {
    if (course.value !== 'all' && e.courseKey !== course.value) return false
    if (type.value !== 'all' && e.type !== type.value) return false
    if (q && !(e.title + ' ' + e.course + ' ' + e.type + ' ' + e.headings.join(' ') + ' ' + e.text).toLowerCase().includes(q)) return false
    return true
  })

  const order = (e: (typeof studyIndex)[number]) =>
    priorityOrder[e.priority] ?? (e.fileType === 'MD' ? 3 : 4)

  switch (sort.value) {
    case 'priority':
      return [...list].sort((a, b) => order(a) - order(b) || a.title.localeCompare(b.title, undefined, { numeric: true }))
    case 'title':
      return [...list].sort((a, b) => a.title.localeCompare(b.title, undefined, { numeric: true }))
    case 'type':
      return [...list].sort((a, b) => a.type.localeCompare(b.type) || a.title.localeCompare(b.title, undefined, { numeric: true }))
    default:
      return [...list].sort((a, b) => {
        if (a.type === 'Unit' && b.type === 'Unit') {
          return a.course.localeCompare(b.course)
            || a.title.localeCompare(b.title, undefined, { numeric: true })
        }
        if (a.type === 'Unit' || b.type === 'Unit') return a.type === 'Unit' ? -1 : 1
        return order(a) - order(b) || a.title.localeCompare(b.title, undefined, { numeric: true })
      })
  }
})

const hasFilters = computed(() => course.value !== 'all' || type.value !== 'all' || query.value.trim() !== '')

function reset() {
  course.value = 'all'
  type.value = 'all'
  query.value = ''
  sort.value = 'featured'
}

function hrefFor(route: string) {
  return pageHref(route)
}
</script>

<template>
  <div class="Materials">
    <div class="Materials__toolbar">
      <div class="Materials__search">
        <Icon name="search" :size="17" />
        <label class="visually-hidden" for="materials-filter">Filter study materials</label>
        <input id="materials-filter" v-model="query" type="search" placeholder="Filter by unit, topic, or file name…" autocomplete="off" />
        <button v-if="query" type="button" class="Materials__clear-input" aria-label="Clear filter" @click="query = ''">
          <Icon name="x" :size="15" />
        </button>
      </div>
      <div class="Materials__sort">
        <label for="materials-sort">Sort by</label>
        <select id="materials-sort" v-model="sort">
          <option value="featured">Recommended</option>
          <option value="priority">Exam priority</option>
          <option value="title">Title A–Z</option>
          <option value="type">Type</option>
        </select>
      </div>
    </div>

    <div class="Materials__filters" role="group" aria-label="Filter by course">
      <button
        v-for="c in courses"
        :key="c.key"
        type="button"
        class="FilterChip"
        :class="{ 'is-active': course === c.key }"
        :aria-pressed="course === c.key"
        @click="course = c.key"
      >{{ c.label }}</button>
    </div>
    <div class="Materials__filters Materials__filters--types" role="group" aria-label="Filter by resource type">
      <button
        v-for="t in types"
        :key="t.key"
        type="button"
        class="FilterChip FilterChip--sm"
        :class="{ 'is-active': type === t.key }"
        :aria-pressed="type === t.key"
        @click="type = t.key"
      >{{ t.label }}</button>
    </div>

    <p class="Materials__count" aria-live="polite">
      Showing <strong>{{ filtered.length }}</strong> of {{ studyIndex.length }} resources
      <button v-if="hasFilters" type="button" class="Materials__reset" @click="reset">Reset filters</button>
    </p>

    <div v-if="filtered.length" class="MaterialGrid">
      <article v-for="item in filtered" :key="item.route + item.title" class="MaterialCard">
        <div class="MaterialCard__bar">
          <span class="FileBadge" :class="`file-${item.fileType.toLowerCase()}`">{{ item.fileType }}</span>
          <span class="MiniTag" :class="`accent-${item.courseKey}`">{{ item.course }}</span>
          <span v-if="item.priority" class="MiniTag priority" :class="`p-${item.priority.toLowerCase().replace(' ', '-')}`">{{ item.priority }}</span>
        </div>
        <h3>{{ item.title }}</h3>
        <p v-if="item.fileType === 'MD' && item.headings.length" class="MaterialCard__topics">
          {{ item.headings.filter(heading => heading !== item.title).slice(0, 3).join(' · ') }}
        </p>
        <p v-else-if="item.size" class="MaterialCard__topics">{{ item.size }} · {{ item.source }}</p>
        <div class="MaterialCard__actions">
          <a
            class="Btn Btn--card"
            :aria-label="(item.fileType === 'MD' ? 'Read notes: ' : 'View file: ') + item.title"
            :href="hrefFor(item.route)" :target="item.fileType === 'MD' ? undefined : '_blank'" :rel="item.fileType === 'MD' ? undefined : 'noopener noreferrer'">
            <Icon :name="item.fileType === 'MD' ? 'book' : 'file'" :size="15" />
            {{ item.fileType === 'MD' ? 'Read notes' : 'View file' }}
          </a>
          <a
            v-if="item.fileType !== 'MD'"
            class="Btn Btn--icon"
            :href="hrefFor(item.route)"
            download
            :aria-label="`Download ${item.title}`"
            title="Download"
          ><Icon name="download" :size="15" /></a>
        </div>
      </article>
    </div>

    <div v-else class="Materials__empty">
      <Icon name="filter" :size="30" />
      <h3>No matching materials</h3>
      <p>Try a different keyword or clear the active filters.</p>
      <button type="button" class="Btn Btn--primary" @click="reset">Clear all filters</button>
    </div>
  </div>
</template>
