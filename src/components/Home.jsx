import earthImage from '../assets/images/home-image.png';
import {useState} from 'react';
import { useNavigate } from 'react-router';

const Home = () => {

    const [readerName,setReaderName] = useState("");
    const [validationMessage,setValidationMessage]= useState("")
    
    
    function isNameValid(value){
        
        return value.trim().length < 2 ? false :true

    }
        
    function startStory(name){

        if(isNameValid(name)=== false){
              
            setValidationMessage( `This is too short for a name. Please enter at least two characters`)
            

        }else {
            
            setValidationMessage("")
            handleClick()
                 
        }
    }   
    
    const navigate = useNavigate();
    function handleClick(){
        navigate("/story")

    }
   
    return (
        
        <div>

            
            
            <div className='image-narration-container'>
            
            <img className='earthImage-home' src={earthImage} alt = "Planet Earth surrounded by nature"/>
            
            <div className='narration-input-container'>
            <div className="home-narration">
                <h1 className='title-home'>Welcome to One Planet, Many Choices!</h1>
                <p>
                     Our planet faces many challenges. Today, we're going to
                     discover one of them: pollution!
                </p>

                <p>
                    Do you know what pollution means? Maybe you've heard
                    the word before. Let's explore it together!
                </p>

                <p>
                    Join this adventure, make choices, and discover how
                    your actions can change our planet!
                </p>
            </div>
             

             
            <label className='name-request' htmlFor="name">Tell me your name:</label>
            <div className='input-form-container' >
           
            <input 
                className='input'
                type="text"
                id="name"
                value = {readerName}
                onChange ={(event)=> setReaderName(event.target.value)}
            />
            <button className='start-button' onClick={() =>startStory(readerName)}>Start Story</button>
           
            </div>
             <p>{validationMessage} </p>
            </div>
            
            

            </div>
            
 
        </div>    
    )  
}

export default Home;