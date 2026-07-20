export default function Score({score}) {
    return (
        <div className="score">
           <p>Date: {score.date}</p> 
            <p>Score: {score.score}</p>
        </div>
    )
}