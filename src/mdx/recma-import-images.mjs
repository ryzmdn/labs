import { slugifyWithCounter } from '@sindresorhus/slugify'
import { visit } from 'estree-util-visit'

const slugify = slugifyWithCounter()
const EXTERNAL_URL = /^[a-z]+:\/\//i

export default function recmaImportImages() {
  return (tree) => {
    slugify.reset()

    const images = {}

    visit(tree, (node) => {
      if (node.type !== 'CallExpression') return
      if (
        node.callee.name !== '_jsx' &&
        node.callee.name !== '_jsxDEV' &&
        node.callee.name !== '_jsxs'
      ) {
        return
      }
      if (node.arguments[0]?.type !== 'MemberExpression') return
      if (node.arguments[0].object?.name !== '_components') return
      if (node.arguments[0].property?.name !== 'img') return
      if (node.arguments[1]?.type !== 'ObjectExpression') return

      const srcProp = node.arguments[1].properties.find(
        (prop) => (prop.key?.name ?? prop.key?.value) === 'src',
      )
      if (!srcProp?.value?.value) return

      const imagePath = srcProp.value.value
      if (EXTERNAL_URL.test(imagePath)) return

      const name =
        images[imagePath] ??
        `${slugify(imagePath).replace(/-/g, '_')}$recmaImportImages`
      images[imagePath] = name
      srcProp.value = { type: 'Identifier', name }
    })

    tree.body.unshift(
      ...Object.entries(images).map(([imagePath, name]) => ({
        type: 'ImportDeclaration',
        specifiers: [
          {
            type: 'ImportDefaultSpecifier',
            local: { type: 'Identifier', name },
          },
        ],
        source: { type: 'Literal', value: imagePath },
      })),
    )
  }
}
