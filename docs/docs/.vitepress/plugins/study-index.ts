import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

export interface StudyEntry {
  title: string
  course: string
  courseKey: string
  type: 'Unit' | 'Lab' | 'Exam Prep' | 'Syllabus' | 'Guide' | 'PDF Downloads' | 'PDF' | 'PPTX'
  priority: string
  source: string
  fileType: 'MD' | 'PDF' | 'PPTX'
  route: string
  headings: string[]
  text: string
  size?: string
}

const VIRTUAL_ID = 'virtual:study-index'
const RESOLVED_ID = '\0' + VIRTUAL_ID

export const COURSES: Record<string, { label: string, code: string, accent: string }> = {
  'advanced-db': { label: 'Advanced Database', code: 'CSC475', accent: 'indigo' },
  'cloud-computing': { label: 'Cloud Computing', code: 'CSC481', accent: 'teal' },
  'decision-support': { label: 'Decision Support System', code: 'CSC483', accent: 'plum' }
}

export function courseFromPath(rel: string): { key: string, label: string } {
  const key = rel.split('/')[0]
  return COURSES[key]
    ? { key, label: COURSES[key].label }
    : { key: 'general', label: 'General' }
}

function cleanText(src: string): string {
  return src
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\$\$?([^$]+)\$\$?/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_>#|~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function extractPageMeta(srcDir: string, relativePath: string) {
  const file = path.join(srcDir, relativePath)
  if (!fs.existsSync(file)) return {}
  const content = fs.readFileSync(file, 'utf8')
  const course = content.match(/^\*\*Course:\*\*\s*(.+)$/m)?.[1]?.trim()
  const priority = content.match(/^\*\*Priority:\*\*\s*(.+)$/m)?.[1]?.trim()
  const source = content.match(/^\*\*Source:\*\*\s*(.+)$/m)?.[1]?.trim()
  return {
    ...(course ? { course } : {}),
    ...(priority ? { priority } : {}),
    ...(source ? { source: source.replace(/^`+|`+$/g, '').trim() } : {})
  }
}

function walk(dir: string, filter: (name: string) => boolean): string[] {
  if (!fs.existsSync(dir)) return []
  const out: string[] = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walk(full, filter))
    else if (filter(entry.name)) out.push(full)
  }
  return out
}

function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2).replace(/\.00$/, '')} MB`
}

type UnitPriorities = Record<string, Record<number, string>>

/** Read suggested unit priorities from the homepage's course tables. */
export function extractUnitPriorities(srcDir: string): UnitPriorities {
  const priorities: UnitPriorities = {}
  const file = path.join(srcDir, 'index.md')
  if (!fs.existsSync(file)) return priorities

  const courseKeys = Object.keys(COURSES)
  let inPrioritySection = false
  let courseKey: string | undefined
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    if (/^##\s/.test(line)) {
      inPrioritySection = /^##\s+Exam priority by course\s*$/i.test(line)
      courseKey = undefined
      continue
    }
    if (!inPrioritySection) continue
    const heading = line.match(/^###\s+(.+?)\s*$/)
    if (heading) {
      courseKey = courseKeys.find(key => COURSES[key].label === heading[1])
      continue
    }
    const row = line.match(/^\|\s*\*\*(Very High|High|Medium)\*\*\s*\|([^|]+)\|/)
    if (!courseKey || !row) continue
    for (const match of row[2].matchAll(/\(Units?\s+(\d+)(?:\s*[-–]\s*(\d+))?\)/gi)) {
      const from = Number(match[1])
      const to = match[2] ? Number(match[2]) : from
      const units = priorities[courseKey] ??= {}
      for (let unit = from; unit <= to; unit++) units[unit] = row[1]
    }
  }
  return priorities
}

export function getUnitPriority(priorities: UnitPriorities, relativePath: string): string {
  const match = relativePath.replace(/\\/g, '/').match(/^([^/]+)\/unit-(\d+)\.md$/)
  return match ? priorities[match[1]]?.[Number(match[2])] || '' : ''
}

export function buildStudyIndex(srcDir: string): StudyEntry[] {
  const entries: StudyEntry[] = []
  const unitPriorities = extractUnitPriorities(srcDir)

  const mdFiles = walk(srcDir, name => name.endsWith('.md') && name !== 'index.md')
    .filter(f => !f.split(path.sep).includes('.vitepress'))
    .filter(f => !f.split(path.sep).includes('public'))
    .sort()

  for (const file of mdFiles) {
    const rel = path.relative(srcDir, file).replace(/\\/g, '/')
    const raw = fs.readFileSync(file, 'utf8')
    const body = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
    const { course, priority, source } = extractPageMeta(srcDir, rel)
    const { key, label } = courseFromPath(rel)

    const headings = [...body.matchAll(/^#{1,4}\s+(.+)$/gm)]
      .map(m => m[1].replace(/\\(.)/g, '$1').trim())
    const h1 = body.match(/^#\s+(.+)$/m)?.[1]?.trim()
    const title = h1 || raw.match(/^title:\s*(.+)$/m)?.[1]?.trim() || rel.replace(/\.md$/, '')

    let type: StudyEntry['type'] = /^.+\/unit-\d+\.md$/.test(rel) ? 'Unit' : 'Guide'
    if (rel.includes('/faq/')) type = 'Exam Prep'
    else if (rel.includes('/resources/')) type = 'PDF Downloads'
    else if (rel.includes('syllabus')) type = 'Syllabus'
    else if (rel.includes('lab')) type = 'Lab'

    entries.push({
      title,
      course: course || label,
      courseKey: key,
      type,
      priority: priority || getUnitPriority(unitPriorities, rel),
      source: source || '',
      fileType: 'MD',
      route: '/' + rel.replace(/\.md$/, ''),
      headings: [...new Set(headings)],
      text: cleanText(body)
    })
  }

  const resourcesDir = path.join(srcDir, 'public', 'resources')
  const resourceFiles = walk(resourcesDir, name => /\.(pdf|pptx)$/i.test(name)).sort()
  for (const file of resourceFiles) {
    const rel = path.relative(resourcesDir, file).replace(/\\/g, '/')
    const ext = path.extname(file).toLowerCase().slice(1).toUpperCase() as 'PDF' | 'PPTX'
    const folder = rel.split('/')[0]
    const { key, label } = folder === 'advanced-db' || folder === 'cloud-computing' || folder === 'decision-support'
      ? { key: folder, label: COURSES[folder].label }
      : { key: 'general', label: 'General' }
    const title = path.basename(file, path.extname(file))
      .replace(/^\(\d+\)\s*/, '')
      .replace(/[_-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
    const url = '/resources/' + rel.split('/').map(encodeURIComponent).join('/')
    entries.push({
      title,
      course: label,
      courseKey: key,
      type: ext,
      priority: '',
      source: path.basename(file),
      fileType: ext,
      route: url,
      headings: [],
      text: `${title} ${label} ${ext} course material`,
      size: formatSize(fs.statSync(file).size)
    })
  }

  return entries
}

export function studyIndexPlugin(srcDir: string): Plugin {
  return {
    name: 'vitepress-study-index',
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID
    },
    load(id) {
      if (id === RESOLVED_ID) {
        return `export const studyIndex = ${JSON.stringify(buildStudyIndex(srcDir))}
export const courseMetadata = ${JSON.stringify(COURSES)}`
      }
    }
  }
}
