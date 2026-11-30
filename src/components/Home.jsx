import earthImage from '../assets/images/home-image.png';
import {useState} from 'react';

const Home = () => {

    const [readerName,setReaderName] = useState("");
    const [validationMessage,setValidationMessage]= useState("")
    
    
    function isNameValid(value){
        
        return value.trim().length < 2 ? false :true

    }
        
    function startStory(name){

        if(isNameValid(name)=== false){
              
            return  `This is too short for a name. Please enter at least two characters`

        }else {
            //TODO: Replace this message with React router to navigate to story page  
            return `start story ${name.trim()}`  
            
        
        }
    }   
    
   
    return (
        
        <div>
            <h1>Welcome to One Planet, Many Choices!</h1>
            <p>
               {`Our planet faces many challenges, and today we're going to explore one of them: pollution!
               Do you know what pollution means? Hmm… Maybe you have an idea, but you're not quite sure. Don't worry!
               Through this interactive storybook, you will discover what this big word means, 
               make your own choices, and see how those choices can affect our planet.`}
            </p>
            <label htmlFor="name">Tell me your name:</label>
            <input 
                type="text"
                id="name"
                value = {readerName}
                onChange ={(event)=> setReaderName(event.target.value)}
            />
            <button onClick={() =>setValidationMessage(startStory(readerName))}>Start Story</button>
            <p>{validationMessage} </p>
            
            <img src={earthImage} alt = "Planet Earth surrounded by nature"/>

            
            

        </div>    
    )  
}

export default Home;