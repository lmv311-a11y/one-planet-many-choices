
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/Home'
import Story from './components/Story'
import About from './components/About'
import{Routes,Route,Link, BrowserRouter} from 'react-router'


function App() {
  

  return (

    <div >
      <div className='header-layout'>
      <Header/>
        
         <nav className="main-content">
          <Link to='/'>Home</Link>
          <Link to='/about'>About</Link>
      </nav> 
      </div>
      <main>
        
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/story' element= {<Story/>}/>
            <Route path='/about' element= {<About/>}/>
          </Routes>
     
      </main>
      
      <Footer/>

    </div>

  )
}

export default App
