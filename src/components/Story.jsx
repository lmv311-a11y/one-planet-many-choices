import forestImage from '../assets/images/main-image.png'
import cityImage from '../assets/images/city.png'
import toyFactory from '../assets/images/toy-factory.png'
import pollution from '../assets/images/pollution-consequences.jpg'
import littering from '../assets/images/littered-forest.png'
import solution from '../assets/images/solution.jpg'
import finalImage from '../assets/images/split-world-globe.png'
import { useState } from 'react'

const Story = () => {
   
   const images = [forestImage, cityImage, toyFactory, pollution, littering, solution, finalImage] 
   
   const [currentImageIndex,setCurrentImageIndex] = useState(0)
    
    function gotToNextImage (indexOfImageClicked){
        if (images.length -1 > indexOfImageClicked){
            setCurrentImageIndex(indexOfImageClicked +1)
        }
    }
     
   
    return (
        <div>
            <h1>Our Story Begins!</h1>
            <p>Welcome to the forest adventure!</p>
            
            
            
            <button onClick={()=> gotToNextImage(currentImageIndex)}  >Next</button>
            <img src = {images[currentImageIndex]} alt = "Story illustration"/>
           
        </div>
    )
}

export default Story;