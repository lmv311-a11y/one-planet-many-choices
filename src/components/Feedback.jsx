import { useState } from 'react'

function MyForm(){
        const [feedback,setFeedback] =useState(null)
        const [feedbackIdea,setFeedbackIdea]=useState(null)
        
        
        
        
        const handleChange= (event)=>{
            setFeedback(event.target.value)
            setFeedbackIdea(event.target.value)
        };

        const feedbackChanges=(e)=>{
            setFeedbackIdea(e.target.value)
            setFeedbackIdea(e.target.value)
        }
   

    const handleSubmit= (event) => {
        alert(`Thank you for your feedback`);
        event.preventDefault();
    }; 
    
    return (

        <div className='feedback-container'>
        <form onSubmit={handleSubmit}>
            <h1>Let me know what you thing</h1>
            <p className='enjoy-question'>Did you enjoy the story about pollution? </p>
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

            <p className='feedbackIdea'>What else can we do to help our planet?</p>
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