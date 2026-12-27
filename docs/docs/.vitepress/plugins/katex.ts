import katex from 'katex'

type MathMarkdownIt = {
  inline: { ruler: { after: (name: string, ruleName: string, fn: any) => void } }
  block: { ruler: { before: (name: string, ruleName: string, fn: any) => void } }
  renderer: { rules: Record<string, (...args: any[]) => string> }
}

const katexOptions = { throwOnError: false, strict: false }

/** Render $...$ (inline) and $$...$$ (display) with KaTeX. */
export function katexPlugin(md: MathMarkdownIt) {
  md.inline.ruler.after('escape', 'math_inline', (state: any, silent: boolean) => {
    const start = state.pos
    if (state.src[start] !== '$' || state.src[start + 1] === '$' || state.src[start + 1] === ' ') {
      return false
    }

    for (let pos = start + 1; pos < state.posMax; pos++) {
      if (state.src[pos] === '\\') {
        pos++
        continue
      }
      if (state.src[pos] === '$' && state.src[pos - 1] !== ' ') {
        const content = state.src.slice(start + 1, pos).trim()
        if (!content) return false
        if (!silent) {
          const token = state.push('math_inline', '', 0)
          token.content = content
        }
        state.pos = pos + 1
        return true
      }
    }
    return false
  })

  md.block.ruler.before('fence', 'math_block', (state: any, startLine: number, endLine: number, silent: boolean) => {
    const pos = state.bMarks[startLine] + state.tShift[startLine]
    const max = state.eMarks[startLine]
    const firstLine = state.src.slice(pos, max)

    if (!firstLine.startsWith('$$')) return false

    let content = firstLine.slice(2).trim()
    let nextLine = startLine

    // Single-line $$...$$
    if (content.endsWith('$$')) {
      content = content.slice(0, -2).trim()
    } else {
      content = content ? content + '\n' : ''
      nextLine = startLine + 1
      let closed = false
      while (nextLine < endLine) {
        const nPos = state.bMarks[nextLine] + state.tShift[nextLine]
        const nMax = state.eMarks[nextLine]
        const line = state.src.slice(nPos, nMax)
        if (line.trim().endsWith('$$')) {
          content += line.trim().slice(0, -2)
          closed = true
          break
        }
        content += line + '\n'
        nextLine++
      }
      if (!closed) return false
      content = content.trim()
    }

    if (!silent) {
      const token = state.push('math_block', '', 0)
      token.content = content
      token.map = [startLine, nextLine + 1]
    }
    state.line = nextLine + 1
    return true
  })

  md.renderer.rules.math_inline = (tokens: any[], idx: number) =>
    katex.renderToString(tokens[idx].content, { ...katexOptions, displayMode: false })

  md.renderer.rules.math_block = (tokens: any[], idx: number) =>
    `<div class="math-block">${katex.renderToString(tokens[idx].content, { ...katexOptions, displayMode: true })}</div>\n`
}
