
import './App.css'
import Home from './sections/home'
import Summary from './sections/summary'
import About from './sections/about'
import StudioProjects from './sections/studioProjects'
import BannerProjects from './sections/bannerProjects'

function App() {

  return (
    <main className="portfolio">
      <Home />
      <Summary />
      <About />
      <StudioProjects />
      <BannerProjects />
    </main>
  )

}

export default App
