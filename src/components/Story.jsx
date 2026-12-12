import forestImage from '../assets/images/main-image.png'
import cityImage from '../assets/images/city.png'
import toyFactory from '../assets/images/toy-factory.png'
import pollution from '../assets/images/pollution-consequences.jpg'
import littering from '../assets/images/littered-forest.png'
import solution from '../assets/images/solution.jpg'
import finalImage from '../assets/images/split-world-globe.png'
import scenes from '../data/scenes'
import Animal from './Animal'
import animalDetails from '../data/animal-info'
import { useState } from 'react'

const images = [forestImage, cityImage, toyFactory, pollution, littering, solution, finalImage];

const Story = () => {
   
    const [currentImageIndex,setCurrentImageIndex] = useState(0);
    const isLastImage = images.length -1 === currentImageIndex;
    const isFirstImage = currentImageIndex === 0;

    const[selectedAnimal,setSelectedAnimal]=useState(null)
    

    function getAnimalInfo(animalSelected){
        
        
         setSelectedAnimal(animalSelected)
         
    }

    function closingCard(){
        
        setSelectedAnimal(null)
    }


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
        {/*<p>{narrations[currentImageIndex].story}</p>*/}
        <div className = "forest-container" >
           <img className= "forest-image" src = {images[currentImageIndex]} alt = "Story illustration"/>
           <img className= "owl-image" src= {animalDetails[0].image} alt = "owl image" onClick={()=> getAnimalInfo( animalDetails[0] )}/>
           <img className= "raccoon-image" src= {animalDetails[1].image} alt = "raccoon image" onClick={()=> getAnimalInfo( animalDetails[1] )}/>
           <img className= "squirrel-image" src= {animalDetails[2].image} alt = "squirrel image" onClick={()=> getAnimalInfo( animalDetails[2] )}/>
           
        </div>   
        {selectedAnimal !== null && <Animal name = {selectedAnimal.name} image = {selectedAnimal.image} description = {selectedAnimal.description} onClose = {closingCard}/>} 
       
       
        
        <button onClick={()=> goToPreviousImage(currentImageIndex)} disabled = {isFirstImage} >Previous</button>
            
        <button onClick={()=> goToNextImage(currentImageIndex)} disabled = {isLastImage} >Next</button>
       
           
    </div>
    
    );
};

export default Story;