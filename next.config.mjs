import { fileURLToPath } from 'node:url'
import nextMDX from '@next/mdx'

const resolvePlugin = (relativePath) =>
  fileURLToPath(new URL(relativePath, import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
}

const withMDX = nextMDX({
  options: {
    recmaPlugins: [resolvePlugin('./src/mdx/recma-import-images.mjs')],
    rehypePlugins: [
      'rehype-unwrap-images',
      resolvePlugin('./src/mdx/rehype-shiki.mjs'),
      resolvePlugin('./src/mdx/rehype-typography.mjs'),
    ],
    remarkPlugins: [
      'remark-gfm',
      resolvePlugin('./src/mdx/remark-mdx-layout.mjs'),
    ],
  },
})

export default withMDX(nextConfig)
