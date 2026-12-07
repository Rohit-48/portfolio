import { expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'

// Tailwind's theme tokens (--font-sans, --font-display, ...) are declared on
// :root, so next/font's variable classes must sit on <html>. On <body> the
// var() references resolve to nothing and every custom font silently falls
// back to a system font.
test('next/font variable classes are applied to <html>, not <body>', () => {
  const src = readFileSync('app/layout.tsx', 'utf8')
  // match the JSX tags themselves (attributes follow), not comments
  const html = src.match(/<html\s[\s\S]*?>/)?.[0] ?? ''
  const body = src.match(/<body\s[\s\S]*?>/)?.[0] ?? ''
  for (const font of ['chillax', 'spaceGrotesk', 'spaceMono', 'silkscreen']) {
    expect(html).toContain(`${font}.variable`)
    expect(body).not.toContain(`${font}.variable`)
  }
})
