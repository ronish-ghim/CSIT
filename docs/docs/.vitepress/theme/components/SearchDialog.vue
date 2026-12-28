<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRouter, withBase } from 'vitepress'
import { studyIndex } from 'virtual:study-index'
import Icon from './Icon.vue'
import { closeSearch, isMac, openSearch, searchOpen, searchQuery } from '../useSearch'

interface Result {
  entry: (typeof studyIndex)[number]
  score: number
  snippet: string
}

const router = useRouter()
const input = ref<HTMLInputElement | null>(null)
const panel = ref<HTMLElement | null>(null)
const activeIndex = ref(0)
const lastFocused = ref<HTMLElement | null>(null)

const quickRoutes = [
  '/advanced-db/unit-3',
  '/advanced-db/unit-4',
  '/cloud-computing/unit-3',
  '/cloud-computing/unit-5',
  '/decision-support/unit-5',
  '/decision-support/faq/exam-questions',
  '/advanced-db/lab',
  '/cloud-computing/lab',
  '/syllabus',
  '/materials'
]

function makeSnippet(text: string, q: string): string {
  if (!q) return text.slice(0, 140).trim() + (text.length > 140 ? '…' : '')
  const at = text.toLowerCase().indexOf(q)
  if (at < 0) return text.slice(0, 140).trim() + (text.length > 140 ? '…' : '')
  const start = Math.max(0, at - 45)
  const end = Math.min(text.length, at + q.length + 75)
  return (start ? '…' : '') + text.slice(start, end).trim() + (end < text.length ? '…' : '')
}

const results = computed<Result[]>(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) {
    return quickRoutes
      .map(route => studyIndex.find(e => e.route === route))
      .filter((e): e is (typeof studyIndex)[number] => Boolean(e))
      .map(entry => ({ entry, score: 0, snippet: makeSnippet(entry.text, '') }))
  }

  const terms = q.split(/\s+/).filter(Boolean)
  const scored: Result[] = []
  for (const entry of studyIndex) {
    const title = entry.title.toLowerCase()
    const course = entry.course.toLowerCase()
    const type = entry.type.toLowerCase()
    const headings = entry.headings.join(' ').toLowerCase()
    const text = entry.text.toLowerCase()
    let score = 0
    let allTermsFound = true

    for (const term of terms) {
      let termScore = 0
      if (title.includes(term)) termScore += title.startsWith(term) ? 18 : 12
      if (headings.includes(term)) termScore += 7
      if (course.includes(term) || type.includes(term) || entry.fileType.toLowerCase().includes(term)) termScore += 4
      const idx = text.indexOf(term)
      if (idx >= 0) termScore += Math.min(5, 1 + (text.split(term).length - 1))
      if (termScore === 0) allTermsFound = false
      score += termScore
    }
    if (allTermsFound && score > 0) {
      if (entry.priority === 'Very High') score += 2
      else if (entry.priority === 'High') score += 1
      scored.push({ entry, score, snippet: makeSnippet(entry.text, terms[0]) })
    }
  }
  return scored.sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title)).slice(0, 14)
})

function segments(text: string, q: string) {
  const term = q.trim().split(/\s+/)[0]
  if (!term) return [{ text, hit: false }]
  const lower = text.toLowerCase()
  const needle = term.toLowerCase()
  const out: { text: string, hit: boolean }[] = []
  let from = 0
  let at = lower.indexOf(needle, from)
  while (at >= 0) {
    if (at > from) out.push({ text: text.slice(from, at), hit: false })
    out.push({ text: text.slice(at, at + needle.length), hit: true })
    from = at + needle.length
    at = lower.indexOf(needle, from)
  }
  if (from < text.length) out.push({ text: text.slice(from), hit: false })
  return out
}

function navigate(entry: (typeof studyIndex)[number]) {
  closeSearch()
  if (entry.fileType !== 'MD') {
    window.open(withBase(entry.route), '_blank', 'noopener,noreferrer')
  } else {
    router.go(withBase(entry.route))
  }
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
    // Ctrl/Cmd+K toggles the dialog instead of resetting the query
    e.preventDefault()
    if (searchOpen.value) closeSearch()
    else openSearch()
    return
  }
  if (e.key === '/' && !searchOpen.value && !isTyping(e.target)) {
    e.preventDefault()
    openSearch()
    return
  }
  if (!searchOpen.value) return
  if (e.key === 'Escape') {
    e.preventDefault()
    closeSearch()
    return
  }
  if (e.key === 'Tab' && panel.value) {
    const controls = panel.value.querySelectorAll<HTMLElement>('input, button')
    const first = controls[0]
    const last = controls[controls.length - 1]
    const focused = document.activeElement
    if (first && last && (!panel.value.contains(focused)
      || (e.shiftKey ? focused === first : focused === last))) {
      e.preventDefault()
      const next = e.shiftKey ? last : first
      next.focus()
    }
    return
  }
  if (e.target !== input.value || e.isComposing || !results.value.length) return
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    activeIndex.value = Math.min(results.value.length - 1, activeIndex.value + 1)
    scrollActive()
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    activeIndex.value = Math.max(0, activeIndex.value - 1)
    scrollActive()
  } else if (e.key === 'Enter' && results.value[activeIndex.value]) {
    e.preventDefault()
    navigate(results.value[activeIndex.value].entry)
  }
}

function isTyping(target: EventTarget | null) {
  const el = target as HTMLElement | null
  return Boolean(el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable))
}

function scrollActive() {
  nextTick(() => {
    document.querySelector('.SearchDialog .is-active')?.scrollIntoView({ block: 'nearest' })
  })
}

watch(searchQuery, () => { activeIndex.value = 0 })

let lockedByUs = false

watch(searchOpen, async open => {
  if (open) {
    lastFocused.value = document.activeElement as HTMLElement | null
    // Only release the scroll lock if we set it (VitePress's mobile nav may own it)
    if (!document.body.style.overflow) {
      document.body.style.overflow = 'hidden'
      lockedByUs = true
    }
    await nextTick()
    input.value?.focus()
  } else {
    if (lockedByUs) {
      document.body.style.overflow = ''
      lockedByUs = false
    }
    if (lastFocused.value?.isConnected) lastFocused.value.focus()
    lastFocused.value = null
  }
})

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  if (lockedByUs) {
    document.body.style.overflow = ''
    lockedByUs = false
  }
})
</script>

<template>
  <Teleport v-if="searchOpen" to="body">
    <div class="SearchDialog" role="dialog" aria-modal="true" aria-label="Search study materials">
      <button class="SearchDialog__backdrop" type="button" tabindex="-1" aria-label="Close search" @click="closeSearch" />
      <div ref="panel" class="SearchDialog__panel">
        <div class="SearchDialog__input-row">
          <Icon name="search" :size="19" />
          <label class="visually-hidden" for="study-search-input">Search study materials</label>
          <input
            id="study-search-input"
            ref="input"
            v-model="searchQuery"
            type="search"
            role="combobox"
            aria-expanded="true"
            aria-controls="study-search-results"
            :aria-activedescendant="results.length ? `study-search-opt-${activeIndex}` : undefined"
            aria-autocomplete="list"
            autocomplete="off"
            spellcheck="false"
            placeholder="Search units, topics, labs, PDFs…"
          />
          <button type="button" class="SearchDialog__close" aria-label="Close search" @click="closeSearch">
            <Icon name="x" :size="16" />
          </button>
        </div>

        <div class="SearchDialog__meta">
          <span aria-live="polite">{{ searchQuery.trim() ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'Quick access' }}</span>
          <span class="SearchDialog__hints"><kbd>↑</kbd><kbd>↓</kbd> navigate · <kbd>↵</kbd> open · <kbd>Esc</kbd> close</span>
        </div>

        <ul v-show="results.length" id="study-search-results" class="SearchDialog__results" role="listbox" aria-label="Search results">
          <li
            v-for="(r, i) in results"
            :id="`study-search-opt-${i}`"
            :key="r.entry.route + r.entry.title"
            class="SearchDialog__result"
            :class="{ 'is-active': i === activeIndex }"
            role="option"
            :aria-selected="i === activeIndex"
            tabindex="-1"
            @mousemove="activeIndex = i"
            @click="navigate(r.entry)"
          >
            <span class="SearchDialog__result-icon">
              <Icon :name="r.entry.fileType === 'PDF' || r.entry.fileType === 'PPTX' ? 'file' : 'book'" :size="17" />
            </span>
            <span class="SearchDialog__result-body">
              <span class="SearchDialog__result-top">
                <span class="SearchDialog__title">
                  <template v-for="(s, si) in segments(r.entry.title, searchQuery)" :key="si">
                    <mark v-if="s.hit">{{ s.text }}</mark><template v-else>{{ s.text }}</template>
                  </template>
                </span>
                <span class="SearchDialog__badges">
                  <span class="MiniTag" :class="`accent-${r.entry.courseKey}`">{{ r.entry.course }}</span>
                  <span class="MiniTag type">{{ r.entry.fileType }}</span>
                  <span v-if="r.entry.priority" class="MiniTag priority" :class="`p-${r.entry.priority.toLowerCase().replace(' ', '-')}`">{{ r.entry.priority }}</span>
                </span>
              </span>
              <span class="SearchDialog__snippet">
                <template v-for="(s, si) in segments(r.snippet, searchQuery)" :key="si">
                  <mark v-if="s.hit">{{ s.text }}</mark><template v-else>{{ s.text }}</template>
                </template>
              </span>
            </span>
            <Icon class="SearchDialog__arrow" name="arrow-right" :size="16" />
          </li>
        </ul>

        <div v-if="!results.length" class="SearchDialog__empty">
          <Icon name="search" :size="28" />
          <p>No materials match “{{ searchQuery }}”.</p>
          <button type="button" class="Btn Btn--subtle" @click="searchQuery = ''; input?.focus()">Clear search</button>
        </div>

        <div class="SearchDialog__footer">
          <span>Searches all {{ studyIndex.filter(e => e.fileType === 'MD').length }} study pages and {{ studyIndex.filter(e => e.fileType !== 'MD').length }} downloadable files.</span>
          <span><kbd>{{ isMac ? '⌘' : 'Ctrl' }}</kbd> + <kbd>K</kbd></span>
        </div>
      </div>
    </div>
  </Teleport>
</template>
