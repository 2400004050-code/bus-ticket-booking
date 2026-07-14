import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import './ClientLayout.css'

function ClientLayout({ children }) {
  return (
    <div className="clientLayout">
      <Header />
      <main className="clientMain">{children}</main>
      <Footer />
    </div>
  )
}

export default ClientLayout
