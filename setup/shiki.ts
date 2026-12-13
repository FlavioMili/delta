import type { ShikiTransformer } from 'shiki'
import { defineShikiSetup } from '@slidev/types'

/*
 * Diff notation: end a line with `// [!code ++]` (added) or `// [!code --]`
 * (removed). The marker is stripped and the line gets `diff add|remove`.
 * Also accepts `# [!code ++]` for shell/Python-style comments.
 */
function notationDiff(): ShikiTransformer {
  let marks = new Map<number, 'add' | 'remove'>()
  return {
    name: 'ft-notation-diff',
    preprocess(code) {
      marks = new Map()
      return code
        .split('\n')
        .map((text, i) => {
          const m = text.match(/\s*(?:\/\/|#)\s*\[!code (\+\+|--)\]\s*$/)
          if (!m)
            return text
          marks.set(i + 1, m[1] === '++' ? 'add' : 'remove')
          return text.slice(0, m.index)
        })
        .join('\n')
    },
    line(node, line) {
      const kind = marks.get(line)
      if (kind)
        this.addClassToHast(node, ['diff', kind])
    },
    pre(node) {
      if (marks.size)
        this.addClassToHast(node, 'has-diff')
    },
  }
}

// Night code blocks on the palette's graphite (#33312e)
export default defineShikiSetup(() => {
  return {
    transformers: [notationDiff()],
    themes: {
      light: 'catppuccin-mocha',
      dark: 'catppuccin-mocha',
    },
    colorReplacements: {
      'catppuccin-mocha': {
        '#1e1e2e': '#33312e', // background → graphite
        '#cdd6f4': '#f5f3ee', // text → frost
        '#cba6f7': '#b99cf5', // keywords → light violet
        '#89b4fa': '#d6ff79', // functions → lime
        '#9399b2': '#958e83', // comments → muted graphite
        '#b4befe': '#f5f3ee', // variables → frost
        // every other accent → amber (#ffc46b, the #pragma colour)
        '#f5e0dc': '#ffc46b',
        '#f2cdcd': '#ffc46b',
        '#f5c2e7': '#ffc46b',
        '#f38ba8': '#ffc46b',
        '#eba0ac': '#ffc46b',
        '#fab387': '#ffc46b',
        '#a6e3a1': '#ffc46b',
        '#94e2d5': '#ffc46b',
        '#89dceb': '#ffc46b',
        '#74c7ec': '#ffc46b',
      },
    },
  }
})
