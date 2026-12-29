import rehypeShikiPlugin from '@shikijs/rehype'
import { createCssVariablesTheme } from 'shiki'

const cssVariablesTheme = createCssVariablesTheme({
  name: 'css-variables',
  variablePrefix: '--shiki-',
})

export default function rehypeShiki() {
  return rehypeShikiPlugin.call(this, {
    theme: cssVariablesTheme,
  })
}
