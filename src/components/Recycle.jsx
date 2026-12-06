const RecycleWaste = (props) => {

    return (
        
            <li>
               
                <img 
                        
                src={props.image} 
                alt={props.name} 
                onClick={() => props.onDelete(props.id)}
               />
            </li>
        
    )
}

export default RecycleWaste;