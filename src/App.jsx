
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/Home'



function App() {
  

  return (
    <div id= "body-container">
      
      <Header/>
      <main className="main-content">
       <Home/>
      </main>
      
      <Footer/>
    </div>
  )
}

export default App
