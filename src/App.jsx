
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Footer from './components/Footer.Jsx'
function App() {
 

  return (


<div className='bg-blue-800 h-auto w-full overflow-hidden'>
   <Navbar/>
<Home/>
<About/>
<Experience/>
<Projects/>
<Footer/>
</div>

 
 
   
  )
}

export default App
