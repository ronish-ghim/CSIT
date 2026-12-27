import { ref } from 'vue'
import { withBase } from 'vitepress'

/** Base-aware href for internal VitePress pages (cleanUrls disabled). */
export function pageHref(route: string): string {
  if (/^https?:\/\//.test(route) || route.startsWith('/resources/') || /\.[a-z0-9]+$/i.test(route)) {
    return withBase(route)
  }
  return withBase(route === '/' ? '/' : route + '.html')
}

export const isMac = typeof navigator !== 'undefined' && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform)

export const searchOpen = ref(false)
export const searchQuery = ref('')

export function openSearch(query = '') {
  searchQuery.value = query
  searchOpen.value = true
}

export function closeSearch() {
  searchOpen.value = false
}
