import animals from '../data/animal-info'

const Animal = (props) => {
            
    return (
            <div>
            <h1>{props.name}</h1>
            <img src={props.image} alt={props.name}/>
            <p>{props.description}</p>
            <button onClick={()=>props.onClose()}>X</button>
            </div>
        

    )
    
   
}

export default Animal;

