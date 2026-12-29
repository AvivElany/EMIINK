import About from '../../components/About/About.tsx'
import Contact from '../../components/Contact/Contact.tsx'
import Flash from '../../components/Flash/Flash.tsx'
import Gallery from '../../components/Gallery/Gallery.tsx'
import Hero from '../../components/Hero/Hero.tsx'
import Process from '../../components/Process/Process.tsx'
import Reviews from '../../components/Reviews/Reviews.tsx'
import Ticker from '../../components/Ticker/Ticker.tsx'
import { useDocumentTitle } from '../../hooks/useDocumentTitle.ts'

export default function Home() {
  useDocumentTitle('Emiink – קעקועי קומיקס')

  return (
    <>
      <Hero />
      <Ticker />
      <Gallery />
      <Flash />
      <About />
      <Process />
      <Reviews />
      <Contact />
    </>
  )
}
