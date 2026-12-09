import { useState } from 'react'

function MyForm(){
        const [feedback,setFeedback] =useState(null)
        const [feedbackIdea,setFeedbackIdea]=useState("")
        
        
        
        
        const handleChange= (event)=>{
            setFeedback(event.target.value)
            
        };

        const feedbackChanges=(e)=>{
            setFeedbackIdea(e.target.value)
            
        }
   

    const handleSubmit= (event) => {
        alert(`Thank you for your feedback`);
        event.preventDefault();
    }; 
    
    return (

        <div className='feedback-container'>
        <form onSubmit={handleSubmit}>
            <h1>This is the end of our adventure!</h1>
            <h2 style={{color:'#168b89'}}> Let me know what you think!</h2>
            <p style={{color:'#202222'}}>Did you enjoy the story about pollution? </p>
            <label >
                <input
                type = "radio"
                name = "enjoyStory"
                value = "yes"
                checked={feedback === 'yes'}
                onChange={handleChange}
                required
                />
                Yes!That was fun to read!
            </label>
            <label >
                <input
                type = "radio"
                name = "enjoyStory"
                value = "no"
                checked={feedback === 'no'}
                onChange={handleChange}
                required
                />
                Not really
            </label>

            <p style={{color:'#202222'}}>What else can we do to help our planet?</p>
            <label htmlFor='feedback'>
            <textarea
            className='textarea'
            name="feedback" 
            id=""
            placeholder='Please type your idea'
            value= {feedbackIdea}
            onChange={feedbackChanges}
            maxLength={200}
            
               
            />
            </label>
            <button className="submit-button"type="submit"> submit</button>
        </form>
        
        </div>
 
    )
    };

    export default MyForm;