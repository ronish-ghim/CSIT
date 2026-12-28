declare module 'virtual:study-index' {
  import type { COURSES, StudyEntry } from '../plugins/study-index'
  export const studyIndex: StudyEntry[]
  export const courseMetadata: typeof COURSES
}
