<script setup lang="ts">
import { computed } from 'vue'
import { courseMetadata, studyIndex } from 'virtual:study-index'
import Icon from './Icon.vue'
import { isMac, openSearch, pageHref } from '../useSearch'

const pages = computed(() => studyIndex.filter(e => e.fileType === 'MD'))
const downloads = computed(() => studyIndex.filter(e => e.fileType !== 'MD'))
const units = computed(() => pages.value.filter(e => e.type === 'Unit'))
const labs = computed(() => pages.value.filter(e => e.type === 'Lab'))

const stats = computed(() => [
  { value: '3', label: 'Courses', icon: 'book' },
  { value: String(units.value.length), label: 'Study units', icon: 'layers' },
  { value: String(labs.value.length), label: 'Lab guides', icon: 'folder' },
  { value: String(downloads.value.length), label: 'PDFs & slides', icon: 'file' }
])

const courseCards = [
  {
    key: 'advanced-db',
    icon: 'database',
    summary: 'EER modeling, object-relational databases, query optimization, distributed databases, and advanced models.',
  },
  {
    key: 'cloud-computing',
    icon: 'cloud',
    summary: 'Cloud architecture, virtualization, programming models, security, and AWS/Azure/GCP platforms.',
  },
  {
    key: 'decision-support',
    icon: 'cpu',
    summary: 'Business decision making, DSS architecture, expert systems, and fuzzy logic controllers.',
  }
].map(card => ({
  ...card,
  code: courseMetadata[card.key].code,
  title: courseMetadata[card.key].label,
  unitList: units.value
    .filter(u => u.courseKey === card.key)
    .sort((a, b) => a.title.localeCompare(b.title, undefined, { numeric: true })),
  fileCount: downloads.value.filter(d => d.courseKey === card.key).length
}))

const quickLinks = computed(() => [
  { route: '/decision-support/faq/exam-questions', title: 'Exam Preparation FAQ', desc: 'FLC, Mamdani & Sugeno, Strategic Impact Grid', icon: 'cap' },
  { route: '/advanced-db/lab', title: 'ADBMS Lab Sheets', desc: 'Practical exercises for all five units', icon: 'folder' },
  { route: '/cloud-computing/lab', title: 'Cloud Lab Resources', desc: 'AWS labs and hands-on exercises', icon: 'cloud' },
  { route: '/syllabus', title: 'Full Syllabus & Downloads', desc: 'Course structure, unit mapping, source files', icon: 'list' }
].map(item => ({ ...item, exists: pages.value.some(p => p.route === item.route) })).filter(item => item.exists))

const featured = computed(() => [
  '/advanced-db/unit-3',
  '/advanced-db/unit-4',
  '/cloud-computing/unit-3',
  '/cloud-computing/unit-5',
  '/decision-support/unit-5',
  '/decision-support/faq/exam-questions'
].map(route => pages.value.find(p => p.route === route)).filter((e): e is (typeof pages.value)[number] => Boolean(e)))
</script>

<template>
  <div class="HomeView">
    <section class="Hero">
      <div class="Hero__eyebrow">
        <span class="Hero__dot" />
        B.Sc. CSIT · 8th Semester · Tribhuvan University
      </div>
      <h1 class="Hero__title">
        Everything you need to<br /><span>study smarter this semester.</span>
      </h1>
      <p class="Hero__desc">
        Unit-wise notes, diagrams, lab guides, and original course slides for
        <strong>Advanced Database</strong>, <strong>Cloud Computing</strong>, and <strong>Decision Support System</strong> — organized for exam preparation.
        <a class="Hero__disclaimer" href="#study-material-disclaimer">Study material disclaimer</a>
      </p>

      <div class="Hero__search-wrap">
        <button type="button" class="Hero__search" aria-label="Search study materials" @click="openSearch()">
          <Icon name="search" :size="19" />
          <span>Search units, topics, labs, PDFs…</span>
          <kbd>{{ isMac ? '⌘' : 'Ctrl' }} K</kbd>
        </button>
        <div class="Hero__actions">
          <a class="Btn Btn--primary" :href="pageHref('/materials')">
            Browse all materials <Icon name="arrow-right" :size="16" />
          </a>
          <a class="Btn Btn--outline" :href="pageHref('/syllabus')">View syllabus</a>
        </div>
      </div>

      <div class="Hero__stats" aria-label="Site content statistics">
        <div v-for="s in stats" :key="s.label" class="Stat">
          <Icon :name="s.icon" :size="17" />
          <strong>{{ s.value }}</strong>
          <span>{{ s.label }}</span>
        </div>
      </div>
    </section>

    <section class="Section" aria-labelledby="courses-heading">
      <div class="Section__head">
        <div>
          <p class="Section__kicker">Courses</p>
          <h2 id="courses-heading">Choose a course</h2>
        </div>
        <a class="Section__link" :href="pageHref('/materials')">Browse everything <Icon name="arrow-right" :size="15" /></a>
      </div>
      <div class="CourseGrid">
        <article v-for="card in courseCards" :key="card.key" class="CourseCard" :class="`accent-${card.key}`">
          <div class="CourseCard__top">
            <span class="CourseCard__icon"><Icon :name="card.icon" :size="21" /></span>
            <span class="CourseCard__code">{{ card.code }}</span>
          </div>
          <h3>{{ card.title }}</h3>
          <p>{{ card.summary }}</p>
          <div class="CourseCard__meta">
            <span>{{ card.unitList.length }} units</span><span aria-hidden="true">·</span>
            <span>{{ card.fileCount }} downloads</span>
          </div>
          <div class="CourseCard__units">
            <a
              v-for="(unit, i) in card.unitList.slice(0, 4)"
              :key="unit.route"
              :href="pageHref(unit.route)"
              :aria-label="unit.title"
              :title="unit.title"
            >{{ unit.title.match(/^Unit (\d+)/)?.[1] || i + 1 }}</a>
            <a
              v-if="card.unitList.length > 4"
              :href="pageHref('/materials')"
              :aria-label="`All ${card.unitList.length} units`"
              :title="`All ${card.unitList.length} units`"
            >+{{ card.unitList.length - 4 }}</a>
          </div>
          <a class="CourseCard__cta" :href="pageHref(card.unitList[0]?.route || '/materials')">
            Start learning <Icon name="arrow-right" :size="15" />
          </a>
        </article>
      </div>
    </section>

    <section class="Section" aria-labelledby="featured-heading">
      <div class="Section__head">
        <div>
          <p class="Section__kicker">Exam focus</p>
          <h2 id="featured-heading">Featured study topics</h2>
        </div>
        <a class="Section__link" :href="pageHref('/decision-support/faq/exam-questions')">Exam FAQ <Icon name="arrow-right" :size="15" /></a>
      </div>
      <div class="FeaturedGrid">
        <a v-for="item in featured" :key="item.route" class="FeaturedCard" :href="pageHref(item.route)">
          <div class="FeaturedCard__badges">
            <span class="MiniTag" :class="`accent-${item.courseKey}`">{{ item.course }}</span>
            <span v-if="item.priority" class="MiniTag priority" :class="'p-' + item.priority.toLowerCase().replace(' ', '-')"><Icon name="flame" :size="11" /> {{ item.priority }}</span>
          </div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.headings.filter(heading => heading !== item.title).slice(0, 3).join(' · ') }}</p>
          <span class="FeaturedCard__go">Open notes <Icon name="arrow-right" :size="14" /></span>
        </a>
      </div>
    </section>

    <section class="Section" aria-labelledby="quick-heading">
      <div class="Section__head">
        <div>
          <p class="Section__kicker">Quick access</p>
          <h2 id="quick-heading">Labs, exam prep & downloads</h2>
        </div>
      </div>
      <div class="QuickGrid">
        <a v-for="item in quickLinks" :key="item.route" class="QuickCard" :href="pageHref(item.route)">
          <span class="QuickCard__icon"><Icon :name="item.icon" :size="18" /></span>
          <span class="QuickCard__body">
            <strong>{{ item.title }}</strong>
            <span>{{ item.desc }}</span>
          </span>
          <Icon class="QuickCard__arrow" name="arrow-right" :size="16" />
        </a>
      </div>
    </section>
  </div>
</template>
