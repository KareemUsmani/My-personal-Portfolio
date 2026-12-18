import Marquee from '../components/shared/Marquee'
import About from '../sections/About/About'
import Contact from '../sections/Contact/Contact'
import Experience from '../sections/Experience/Experience'
import Hero from '../sections/Hero/Hero'
import Projects from '../sections/Projects/Projects'
import Skills from '../sections/Skills/Skills'

const marqueeItems = ['React', 'Node.js', 'Express.js', 'MongoDB']

export default function Home({ ready }) {
  return (
    <>
      <Hero ready={ready} />
      <Marquee items={marqueeItems} speed={34} />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </>
  )
}
