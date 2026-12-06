import { Link } from 'react-router-dom';
export default function ExerciseCard({ exercise }) {
    return (
        <div className="card">
            <img src={exercise.image} alt={exercise.name + ' exercise'} />
            <h2>{exercise.name}</h2><p>{exercise.muscle}</p>
            <Link to={'/exercises/' + exercise.id} className="btn">View Details</Link>
        </div>
    );
}
