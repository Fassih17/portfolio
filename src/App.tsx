import { LazyMotion, MotionConfig, domMax } from 'motion/react'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About, Experience, Skills } from './components/Sections'
import { Projects, SignVerseCaseStudy } from './components/Projects'
import { Contact, Footer } from './components/Closing'

export default function App() {
  return (
    <LazyMotion features={domMax} strict>
      {/* reducedMotion="user" turns transform animations off for people who ask their OS for less motion */}
      <MotionConfig reducedMotion="user">
        <Nav />
        <main id="main">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <SignVerseCaseStudy />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}
