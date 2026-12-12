
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/Home'
import Story from './components/Story'
import About from './components/About'
import{Routes,Route,Link} from 'react-router'


function App() {
  

  return (
    <div id= "body-container">
      
      <Header/>
      <main className="main-content">
          <Link to='/'>Home</Link>
          <Link to='/about'>About</Link>
          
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
