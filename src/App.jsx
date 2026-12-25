import { ThemeProvider } from './contexts/ThemeContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import FeaturedImage from './components/FeaturedImage'
import Events from './components/Events'
import Team from './components/Team'
import SocialLinks from './components/SocialLinks'
import Support from './components/Support'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { fetchPage, useVunoraEditScope, VunoraSections } from './lib/vunora'

function App() {
  const { data: cmsPage } = fetchPage('app')
  useVunoraEditScope(cmsPage, "src/App.jsx")
  const sections = {
    navbar: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/navbar[0] */
      <Navbar />
    ),
    hero: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/hero[0] */
      <Hero />
    ),
    about: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/about[0] */
      <About />
    ),
    featured_image: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/featuredimage[0] */
      <FeaturedImage />
    ),
    events: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/events[0] */
      <Events />
    ),
    team: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/team[0] */
      <Team />
    ),
    social_links: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/sociallinks[0] */
      <SocialLinks />
    ),
    support: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/support[0] */
      <Support />
    ),
    contact: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/contact[0] */
      <Contact />
    ),
    footer: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/footer[0] */
      <Footer />
    ),
    section: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/section[0] */
      <section data-vunora-widget="section" className="vunora-layout-section"><h2 data-vunora-widget="heading">Heading</h2></section>
    ),
    section_2: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/section[1] */
      <section data-vunora-widget="section" className="vunora-layout-section py-20 bg-white dark:bg-gray-900"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="text-center mb-16"><h2 data-vunora-widget="heading" className="text-4xl md:text-5xl font-bold mb-6 text-gray-800 dark:text-white">What members say</h2></div></div></section>
    ),
    section_3: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/section[2] */
      <section data-vunora-widget="section" className="vunora-layout-section py-20 bg-white dark:bg-gray-900"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="text-center mb-16"><p data-vunora-widget="text" className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">Text</p></div></div></section>
    ),
    section_4: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/section[3] */
      <section data-vunora-widget="section" className="vunora-layout-section py-16 bg-white dark:bg-gray-900"><div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"><div className="text-center mb-16"><a data-vunora-widget="button" className="bg-gradient-to-r from-aws-orange to-yellow-500 text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center space-x-2 hover:shadow-lg transition-all duration-300 whitespace-nowrap">Learn more</a></div></div></section>
    ),
  }
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 overflow-x-hidden">
        <VunoraSections page={cmsPage} sections={sections} fallback={['navbar', 'hero', 'about', 'section_2', 'featured_image', 'events', 'team', 'social_links', 'support', 'section', 'section_4', 'contact', 'section_3', 'footer']} />
      </div>
    {/*vunora:styles:start*/}
      <style>{`
      .vunora-layout-section {
        width: 100%;
      }
      `}</style>
    {/*vunora:styles:end*/}
    </ThemeProvider>
  )
}

export default App
