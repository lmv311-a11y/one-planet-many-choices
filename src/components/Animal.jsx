import animals from '../data/animal-info'

const Animal = (props) => {
            
    return (
            <div className='animal-card'>
            <h1 className='header-card'>{props.name}</h1>
            <img className="animal-image" src={props.image} alt={props.name}/>
            <p>{props.description}</p>
            <button className='close-button' onClick={()=>props.onClose()}>X</button>
            </div>
        

    )
    
   
}

export default Animal;

