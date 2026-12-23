import { useEffect, useState } from 'react'

export default function App() {
  const [requests, setRequests] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const fetchRequests = async () => {
    setError('')
    try {
      const res = await fetch('/api/requests', { credentials: 'include' })
      if (!res.ok) throw new Error('Unable to load requests')
      const data = await res.json()
      setRequests(Array.isArray(data) ? data : data.requests || data.data || [])
    } catch (err) {
      setError(err.message || 'Failed to fetch requests')
    }
  }

  useEffect(() => {
    fetchRequests()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim()) return

    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
        }),
      })
      if (!res.ok) throw new Error('Unable to create request')
      setTitle('')
      setDescription('')
      await fetchRequests()
    } catch (err) {
      setError(err.message || 'Create failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="container">
      <h1>Request Workflow</h1>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Request title"
          required
        />

        <label htmlFor="description">Description</label>
        <input
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Short description"
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Create Request'}
        </button>
      </form>

      <h2>Requests ({requests.length})</h2>
      <ul>
        {requests.map((req, idx) => (
          <li key={req._id || req.id || idx}>
            <strong>{req.title || 'Untitled Request'}</strong>
            {req.status ? ` — ${req.status}` : ''}
          </li>
        ))}
      </ul>
    </main>
  )
}
