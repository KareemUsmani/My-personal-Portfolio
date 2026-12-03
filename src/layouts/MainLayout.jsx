import Cursor from '../components/shared/Cursor'
import Footer from '../components/Footer/Footer'
import Header from '../components/Header/Header'
import Loader from '../components/Loader/Loader'
import ScrollProgress from '../components/shared/ScrollProgress'

export default function MainLayout({ children, loading, onLoaded }) {
  return (
    <>
      <Cursor />
      <ScrollProgress />
      {loading && <Loader onComplete={onLoaded} />}
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}
