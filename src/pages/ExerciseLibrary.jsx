import { Link } from 'react-router-dom';
import { useState } from 'react';
import ExerciseCard from '../components/ExerciseCard';
import exercises from '../data/exercises';

export default function ExerciseLibrary() {
    const [search, setSearch] = useState('');
    const [muscle, setMuscle] = useState('');
    const [equipment, setEquipment] = useState('');
    const [difficulty, setDifficulty] = useState('');
    const muscles = [...new Set(exercises.map(e => e.muscle))];
    const equipmentList = [...new Set(exercises.map(e => e.equipment))];
    const levels = [...new Set(exercises.map(e => e.difficulty))];
    const filtered = exercises.filter(e => e.name.toLowerCase().includes(search.toLowerCase()) && (!muscle || e.muscle === muscle) && (!equipment || e.equipment === equipment) && (!difficulty || e.difficulty === difficulty));
    return (
        <>
<main className="container">
    <p className="subtitle">YOUR EXERCISES</p><h1>Exercise Library</h1>
    <p className="description">Choose an exercise to view its details.</p>
    <div className="filter-row">
        <label>Search <input type="search" placeholder="Search exercises" value={search} onChange={e => setSearch(e.target.value)} /></label>
        <label>Muscle <select value={muscle} onChange={e => setMuscle(e.target.value)}><option value="">All muscles</option>{muscles.map(m => <option key={m}>{m}</option>)}</select></label>
        <label>Equipment <select value={equipment} onChange={e => setEquipment(e.target.value)}><option value="">All equipment</option>{equipmentList.map(m => <option key={m}>{m}</option>)}</select></label>
        <label>Difficulty <select value={difficulty} onChange={e => setDifficulty(e.target.value)}><option value="">All levels</option>{levels.map(m => <option key={m}>{m}</option>)}</select></label>
    </div>
    <section className="exercise-grid" aria-label="Exercise list">{filtered.map(exercise => <ExerciseCard key={exercise.id} exercise={exercise} />)}</section>
    {!filtered.length && <p role="status">No exercises found.</p>}
</main>
        </>
    );
}
