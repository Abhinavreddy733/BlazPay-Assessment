import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Companies from './components/Companies'
import Features from './components/Features'
import BlazAI from './components/BlazAI'
import Rewards from './components/Rewards'
import ThirdParty from './components/ThirdParty'
import Waitlist from './components/Waitlist'
import Footer from './components/Footer'
import Chain from './components/Chain'

function App() {

  return (
    <div className=' min-h-screen w-full text-white bg-black ' >
      <div className="h-screen w-full relative bg-black">
        <div
          className="absolute inset-0 z-0"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(25, 80, 146, 0.25), transparent 70%), #000000",
          }}
        />
        <div className=' relative z-10 ' >
          <Navbar/>
          <Hero />
        </div>
      </div>
      <div className=' w-full min-h-screen bg-black pl-[8vw] pr-[8vw] ' >
          <Companies />
          <Features />
      </div>
      <div className=' w-full h-screen pl-[8vw] pr-[8vw] ' >
          <BlazAI />
      </div>
       <div className=' w-full min-h-screen pl-[8vw] pr-[8vw] ' >
          <Chain />
      </div>
      <div className=' w-full min-h-screen mb-[5vh] pl-[12vw] pr-[12vw] ' >
          <Rewards />
      </div>
      <div className=' w-full h-screen pl-[8vw] pr-[8vw] ' >
          <ThirdParty />
      </div>
      <div className=' w-full h-screen pl-[8vw] pr-[8vw]' >
        <Waitlist />
      </div>
      <div className=' w-full h-[75vh] pl-[8vw] pr-[8vw] ' >
          <Footer />
      </div>
    </div>

  )
}

export default App
