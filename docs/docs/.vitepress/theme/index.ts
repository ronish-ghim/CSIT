import DefaultTheme from 'vitepress/theme'
import 'katex/dist/katex.min.css'
import './custom.css'
import Layout from './Layout.vue'
import Icon from './components/Icon.vue'
import MaterialsBrowser from './components/MaterialsBrowser.vue'

export default {
  ...DefaultTheme,
  Layout,
  enhanceApp({ app }: { app: any }) {
    DefaultTheme.enhanceApp?.({ app } as any)
    app.component('Icon', Icon)
    app.component('MaterialsBrowser', MaterialsBrowser)
  }
}
