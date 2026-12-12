import forestImage from '../assets/images/main-image.png'
import cityImage from '../assets/images/city.png'
import toyFactory from '../assets/images/toy-factory.png'
import pollution from '../assets/images/pollution-consequences.jpg'
import littering from '../assets/images/littered-forest.png'
import solution from '../assets/images/solution.jpg'
import finalImage from '../assets/images/split-world-globe.png'
import { useState } from 'react'

const images = [forestImage, cityImage, toyFactory, pollution, littering, solution, finalImage];

const Story = () => {
   
    const [currentImageIndex,setCurrentImageIndex] = useState(0);
   
    const isLastImage = images.length -1 === currentImageIndex;
    
    const isFirstImage = currentImageIndex === 0;

    
    function goToNextImage (indexOfImageClicked){
        
        if (images.length -1 > indexOfImageClicked){
            setCurrentImageIndex(indexOfImageClicked +1);
        }
    }

    function goToPreviousImage (indexOfImageClicked){
        
        if (indexOfImageClicked > 0){
            setCurrentImageIndex(indexOfImageClicked -1);
        }
    }
     
    return (
        
    <div>
        <h1>Our Story Begins!</h1>
        <p>Welcome to the forest adventure!</p>
            
        <img src = {images[currentImageIndex]} alt = "Story illustration"/>
        
        <button onClick={()=> goToPreviousImage(currentImageIndex)} disabled = {isFirstImage} >Previous</button>
            
        <button onClick={()=> goToNextImage(currentImageIndex)} disabled = {isLastImage} >Next</button>
       
           
    </div>
    
    );
};

export default Story;