import Header from './components/Header'
import Experience from './components/Experience'
import Education from './components/Education'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-slate-50 py-16 px-6 font-sans text-slate-900 tracking-tight">
      {}
      <div className="max-w-4xl mx-auto space-y-10">
        <Header />
        <Experience />
        <Education />
        <Footer />
      </div>
    </div>
  )
}

export default App