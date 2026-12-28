// Excalidraw 0.8 embeds the canvas family, CDN path and SVG export URL
// in its bundles. Keep the numeric font ID so saved sketches still load.
module.exports = function sketchFontLoader(source) {
  return source
    .replace(
      /\w+\.p\s*\+\s*(\\?")excalidraw-assets(?:-dev)?\/Virgil\.woff2/g,
      '$1/fonts/ShantellSans.woff2'
    )
    .replaceAll('https://excalidraw.com/Virgil.woff2', 'https://justjavascript.com/fonts/ShantellSans.woff2')
    .replaceAll('Virgil', 'ShantellSans')
}
