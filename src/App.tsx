import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WorkflowSteps from './components/WorkflowSteps'
import ScoringBreakdown from './components/ScoringBreakdown'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <Hero />
      <WorkflowSteps />
      <ScoringBreakdown />
      <Footer />
    </div>
  )
}

export default App
