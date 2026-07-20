import Score from './Score'

export default function Learner({learner}) {


    return(
        <div className="learner">
            <h2>{learner.name}</h2>
            <p>{learner.bio}</p>

            {learner.scores.map((scoreObject, id) => (
               <Score key={id} score={scoreObject}/> 
        ))}
        </div>

        
    )
}