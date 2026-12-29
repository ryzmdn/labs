function isWhitespaceText(node) {
  return node.type === 'text' && node.value.trim() === ''
}

export default function rehypeTypography() {
  return (tree) => {
    const newChildren = []
    let group = []

    function flushGroup() {
      if (group.some((node) => !isWhitespaceText(node))) {
        newChildren.push({
          type: 'mdxJsxFlowElement',
          name: 'Typography',
          attributes: [],
          children: group,
        })
      }
      group = []
    }

    for (const node of tree.children ?? []) {
      if (node.type === 'mdxjsEsm' || node.type === 'mdxJsxFlowElement') {
        flushGroup()
        newChildren.push(node)
      } else if (group.length === 0 && isWhitespaceText(node)) {
        continue
      } else {
        group.push(node)
      }
    }

    flushGroup()
    tree.children = newChildren
  }
}
