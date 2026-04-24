import { useEffect, useState } from 'react'

export default function App() {
  const [msg, setMsg] = useState(null)
  const apiBase = import.meta.env.VITE_API_URL || ''

  useEffect(() => {
    const url = apiBase ? `${apiBase}/api/hello` : '/api/hello'
    fetch(url)
      .then((r) => r.json())
      .then((d) => setMsg(d))
      .catch((e) => setMsg({ error: String(e) }))
  }, [apiBase])

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>Client - API link test</h1>
      <p><strong>VITE_API_URL:</strong> {apiBase || '<not set - using proxy>'}</p>
      <pre>{msg ? JSON.stringify(msg, null, 2) : 'Loading...'}</pre>
    </div>
  )
}
