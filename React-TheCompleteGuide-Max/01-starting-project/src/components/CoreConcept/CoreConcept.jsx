

function CoreConcept(props){
    return (
        <li>
            <img src={props.image} alt={props.tittle}/>
            <h2>{props.title}</h2>
            <p>{props.description}</p>
        </li>
    )
}

export default CoreConcept;
