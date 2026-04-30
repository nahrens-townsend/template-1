import { Routes, Route } from 'react-router-dom'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Home from '@/pages/Home'
import Contact from '@/pages/Contact'
import Gallery from '@/pages/Gallery'
import About from '@/pages/About'
import Services from '@/pages/Services'
import GardenDesign from '@/pages/GardenDesign'
import Hardscapes from '@/pages/Hardscapes'
import TreeServices from '@/pages/TreeServices'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/garden-design" element={<GardenDesign />} />
          <Route path="/services/hardscapes" element={<Hardscapes />} />
          <Route path="/services/tree-services" element={<TreeServices />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
