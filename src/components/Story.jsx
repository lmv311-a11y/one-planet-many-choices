import forestImage from '../assets/images/main-image.png'
import cityImage from '../assets/images/city.png'
import toyFactory from '../assets/images/toy-factory.png'
import pollution from '../assets/images/pollution-consequences.jpg'
import littering from '../assets/images/littered-forest.png'
import solution from '../assets/images/solution.jpg'
import finalImage from '../assets/images/split-world-globe.png'
import scenes from '../data/scenes'
import Scenario from './Scenario'
import Animal from './Animal'
import animalDetails from '../data/animal-info'
import wasteImages from '../data/waste-info'
import RecycleWaste from './Recycle'
import { useState } from 'react'



const Story = () => {
   
    const [currentSceneIndex,setCurrentSceneIndex] = useState(0)
  
    const isLastScene = scenes.length -1 === currentSceneIndex;
    const isFirstScene = currentSceneIndex === 0;

    const[selectedAnimal,setSelectedAnimal]=useState(null)
    
    
    const isYesButton = [1, 2].includes(currentSceneIndex);
    const changeButtonName = isYesButton ? "Yes" : "Next";


        

    function getAnimalInfo(animalSelected){
        setSelectedAnimal(animalSelected)
    }

    function closingCard(){
        setSelectedAnimal(null)
    }
   
    function goToNextStory (indexOfStory){
        
        if (scenes.length -1 > indexOfStory){
            setCurrentSceneIndex(indexOfStory +1);
        }
    }
    
    function goToPreviousStory (indexOfStory){
        
        if (indexOfStory > 0){
            setCurrentSceneIndex(indexOfStory -1);
        }
    }
    

      const [wasteList,setWasteList]=useState(wasteImages)

            function handleDelete (idToDelete){

                const updateWasteList= wasteList.filter((waste)=> waste.id !== idToDelete)
                 setWasteList(updateWasteList)
            }
               //TODO for DRY  
        //const visibleScene = scenes.slice(0,currentSceneIndex+1);
        //console.log(visibleScene)
        // const imageName = visibleScene.map((scenes) => scenes.image);
        //console.log(` here is the scene ${imageName`)
 

    return (
        
      

        <div>
            <div className= "narration-layout">
                      
                <div className='collage-container'>
                           
                    <div className='forest-container'>
                        <img 
                           
                            className='forest-image'
                            src={scenes[0].image}
                            alt='forest and animals illustration'
                                                                  
                        />
                       
                       <img 
                            className='owl-image'
                            src={animalDetails[0].image}
                            alt="owl image"
                            onClick={() => getAnimalInfo(animalDetails[0])}
                        />
                      
                       <img 
                            className='raccoon-image'
                            src={animalDetails[1].image}
                            alt="raccoon image"
                            onClick={() => getAnimalInfo(animalDetails[1])}
                        />
                       
                       <img 
                            className='squirrel-image'
                            src={animalDetails[2].image}
                            alt="squirrel image"
                            onClick={() => getAnimalInfo(animalDetails[2])}
                        />
                   
                    </div>
                    
                    <div className='recycle-container'> 
                      
                        {currentSceneIndex >=5 &&(
                            <img
                          
                                className='littering-scene'
                                src={scenes[5].image}
                                alt='littering illustration'
                        
                            />
                        )}  

                        {currentSceneIndex ===6 &&(
                        
                            <ul 
                                className='deleteWaste-container'>
                                {wasteList.map((wasteImage) => 
                                <RecycleWaste 
                                    key={wasteImage.id} 
                                    image={wasteImage.image} 
                                    id={wasteImage.id} 
                                    name={wasteImage.name} 
                                    onDelete={handleDelete}
                                />   
                                )} 
                            
                            </ul>
                        )}
                     
                                             
                    </div>
                        
                    {selectedAnimal !== null && 
                        <Animal 
                            name = {selectedAnimal.name} 
                            image = {selectedAnimal.image} 
                            alt ={selectedAnimal.alt} 
                            description = {selectedAnimal.description} 
                            onClose = {closingCard}
                        />
                    } 
                
                    {currentSceneIndex>=2 && 
                        <img className= "city-image" src = {scenes[2].image} alt = "Story illustration"/> }
                    {currentSceneIndex>=3 && 
                        <img className= "factory-image" src = {scenes[3].image} alt = "Story illustration"/> }
                    {currentSceneIndex>=4 && 
                        <img className= "pollution-image" src = {scenes[4].image} alt = "Story illustration"/> }
                    {currentSceneIndex>=7 && 
                        <img className= "planting-image" src = {scenes[7].image} alt = "Story illustration"/> }
                    {currentSceneIndex>=8 && 
                        <img className= "earth-image" src = {scenes[8].image} alt = "Story illustration"/> }
       
            
                </div>
                  
                <div className='narration-button-container'>
                  <Scenario  story={scenes[currentSceneIndex].story} />
                   {isYesButton && <button className='yes-button'onClick={()=> goToNextStory(currentSceneIndex)}  disabled = {isLastScene} >{changeButtonName}</button>}
               
                </div>  
                     
              
        </div>
       
        <div className='story-button-container'>
        <button className='previous-button' onClick={()=> goToPreviousStory(currentSceneIndex)} disabled = {isFirstScene} >Previous</button>
        {!isYesButton && <button className='next-button'onClick={()=> goToNextStory(currentSceneIndex)} disabled = {isLastScene} >{changeButtonName}</button>}
        </div>
           
    </div>
    
    );
}

export default Story;