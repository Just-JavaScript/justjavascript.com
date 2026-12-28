const images = require('remark-images')
const emoji = require('remark-emoji')
const unwrapImages = require('remark-unwrap-images')
const withImages = require(`next-images`)
const withSvgr = require(`next-svgr`)
const withPlugins = require('next-compose-plugins')
const withMDX = require('@next/mdx')({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [images, emoji, unwrapImages],
  },
})

const IMAGE_HOST_DOMAINS = [
  'res.cloudinary.com',
  'hardcore-golick-433858.netlify.app',
]

const nextConfig = {
  experimental: {
    cpus: 2,
    scrollRestoration: true,
  },
  images: {
    domains: IMAGE_HOST_DOMAINS,
  },
  async redirects() {
    return []
  },
}

module.exports = withPlugins(
  [
    withSvgr,
    withImages(),
    withMDX({
      webpack(config) {
        config.module.rules.push({
          test: /@excalidraw\/excalidraw\/dist\/excalidraw\..*\.js$/,
          use: require.resolve('./scripts/sketch-font-loader.cjs'),
        })
        return config
      },
      pageExtensions: ['js', 'jsx', 'md', 'mdx'],
    }),
  ],
  nextConfig
)
