const RecycleWaste = (props) => {

    return (
        
            <li>
               
                <img className="trash"
                        
                src={props.image} 
                alt={props.name} 
                onClick={() => props.onDelete(props.id)}
               />
            </li>
        
    )
}

export default RecycleWaste;