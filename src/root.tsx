import '@fontsource-variable/plus-jakarta-sans'
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
// Global styles load first so a component's own CSS can override the shared utilities.
import './styles/tokens.css'
import './styles/global.css'
import './styles/utilities.css'
import latinFont from '@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2?url'

export const links = () => [
  { rel: 'preload', href: latinFont, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
]
// Set the theme before first paint to avoid a flash. Dark is the default.
const themeScript = `try {
  var t = localStorage.getItem('theme')
  document.documentElement.dataset.theme = t === 'light' || t === 'dark' ? t : 'dark'
} catch (e) {
  document.documentElement.dataset.theme = 'dark'
}
if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  document.documentElement.dataset.motion = ''
}`

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function Root() {
  return <Outlet />
}
