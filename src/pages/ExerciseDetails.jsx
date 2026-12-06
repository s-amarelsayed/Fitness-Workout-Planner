import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import exercises from '../data/exercises';

export default function ExerciseDetails() {
    const { id } = useParams();
    const exercise = exercises.find(e => e.id === id);
    return (
        <>
<main className="container">
    <Link to="/exercises" className="back">← Back to Exercise Library</Link>
    <p className="subtitle">EXERCISE GUIDE</p><p className="description">Learn how to perform each exercise correctly and safely.</p>
    {!exercise ? <p>Exercise not found.</p> : <section>
        <h1>{exercise.name}</h1><div className="details-grid">
            <div className="card"><img src={exercise.image} alt={exercise.name}/><h2>Exercise Information</h2><p><strong>Muscle:</strong> <span>{exercise.muscle}</span></p><p><strong>Equipment:</strong> <span>{exercise.equipment}</span></p><p><strong>Difficulty:</strong> <span>{exercise.difficulty}</span></p></div>
            <div className="details-content">
                <div className="card"><h2>How to Perform</h2><ol>{exercise.steps.map(step => <li key={step}>{step}</li>)}</ol></div>
                <div className="card"><h2>Safety Tips</h2><p>{exercise.safety}</p></div>
                <div className="card"><h2>Recommended Workout</h2><p>Sets: {exercise.sets}</p><p>Reps: {exercise.reps}</p><Link to="/history" className="btn">View Workout History</Link> <Link to={'/routine?exercise=' + exercise.id} className="btn">Add to Routine</Link></div>
            </div>
        </div>
    </section>}
</main>
        </>
    );
}
