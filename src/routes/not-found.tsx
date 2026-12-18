import { Link } from 'react-router'

export function meta() {
  return [{ title: 'Page not found' }]
}

export default function NotFound() {
  return (
    <main>
      <h1>Page not found</h1>
      <p>That page doesn't exist.</p>
      <Link to="/">Back home</Link>
    </main>
  )
}
