import * as path from 'node:path'
import { Parser } from 'acorn'
import jsx from 'acorn-jsx'

const parser = Parser.extend(jsx())
const parseOptions = { ecmaVersion: 'latest', sourceType: 'module' }

const layouts = [
  {
    dir: path.resolve('src/app/blog').replaceAll('\\', '/') + '/',
    source: '@/app/blog/wrapper',
    metaName: 'article',
  },
  {
    dir: path.resolve('src/app/work').replaceAll('\\', '/') + '/',
    source: '@/app/work/wrapper',
    metaName: 'caseStudy',
  },
]

export default function remarkMDXLayout() {
  return (tree, file) => {
    const filename = (file.history?.[0] ?? file.path)?.replaceAll('\\', '/')
    if (!filename) return

    const match = layouts.find((layout) => filename.startsWith(layout.dir))
    if (!match) return

    const imp = `import _Layout from '${match.source}'`
    const exp = `export default function Layout(props) {
      return <_Layout {...props} ${match.metaName}={${match.metaName}} />
    }`

    tree.children.push(
      {
        type: 'mdxjsEsm',
        value: imp,
        data: { estree: parser.parse(imp, parseOptions) },
      },
      {
        type: 'mdxjsEsm',
        value: exp,
        data: { estree: parser.parse(exp, parseOptions) },
      },
    )
  }
}
