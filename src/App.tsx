import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WorkflowSteps from './components/WorkflowSteps'
import Stats from './components/Stats'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <Hero />
      <WorkflowSteps />
      <Stats />
      <Footer />
    </div>
  )
}

export default App
