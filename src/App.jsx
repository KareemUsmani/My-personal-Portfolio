import { useCallback, useEffect, useState } from 'react'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.body.classList.toggle('is-loading', loading)
    return () => document.body.classList.remove('is-loading')
  }, [loading])

  useEffect(() => {
    if (loading) return
    window.scrollTo(0, 0)
  }, [loading])

  // Safety net: never let a stalled loader hide the page.
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 6000)
    return () => window.clearTimeout(timer)
  }, [])

  const handleLoaded = useCallback(() => setLoading(false), [])

  return (
    <MainLayout loading={loading} onLoaded={handleLoaded}>
      <Home ready={!loading} />
    </MainLayout>
  )
}
