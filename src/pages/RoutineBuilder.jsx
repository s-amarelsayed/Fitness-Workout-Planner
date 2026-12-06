import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import exercises from '../data/exercises';

export default function RoutineBuilder({ routine, setRoutine }) {
    const [searchParams] = useSearchParams();
    const days = [['Monday','Chest'],['Tuesday','Back'],['Wednesday','Rest'],['Thursday','Legs'],['Friday','Shoulders'],['Saturday','Arms'],['Sunday','Rest']];
    const [activeDay, setActiveDay] = useState('Monday');
    const today = routine.filter(e => e.day === activeDay);
    function addExercise(event) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const exercise = exercises.find(e => e.id === form.get('exercise'));
        if (!exercise) return;
        const day = form.get('day');
        setRoutine([...routine, {...exercise, id: Date.now(), day, sets: Number(form.get('sets')), reps: Number(form.get('reps')), rest: Number(form.get('rest')), difficulty: form.get('difficulty')}]);
        setActiveDay(day);
        event.currentTarget.reset();
    }
    return (
        <>
<main className="container">

        <p className="subtitle">YOUR WORKOUT PLAN</p>

        <h1>Routine Builder</h1>

        <p className="description">
            Organize your workouts and build a training
            plan that fits your goals.
        </p>

        <section className="card mb-7">

            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5">

                <div>
                    <h2 className="text-2xl font-bold mb-2">
                        My Weekly Routine
                    </h2>

                    <p>
                        A balanced workout plan for building strength.
                    </p>
                </div>

                <span className="routine-badge">
                    Active Plan
                </span>

            </div>

        </section>

        <section className="mb-8">

            <h2 className="section-title">Training Days</h2>

            <div className="days-grid">{days.map(([day, group]) => <button key={day} type="button" className={'day-box ' + (day === activeDay ? 'active-day' : '')} onClick={() => setActiveDay(day)}><span>{day.slice(0, 3).toUpperCase()}</span><strong>{group}</strong></button>)}</div></section>

        <div className="routine-layout">

            <section>

                <div className="flex flex-wrap justify-between items-center gap-4 mb-6">

                    <div>
                        <p className="subtitle">{activeDay.toUpperCase()} WORKOUT</p>
                        <h2 className="text-2xl font-bold">
                            {activeDay === "Monday" ? "Chest & Upper Body" : "Your training plan"}
                        </h2>
                    </div>

                    <span className="routine-badge">
                        {today.length} Exercises
                    </span>

                </div>

                <div className="flex flex-col gap-4">{today.map((item, index) => <article key={item.id} className="routine-exercise"><div className="exercise-count">{String(index+1).padStart(2,'0')}</div><div className="flex-1"><h3>{item.name}</h3><p>{item.muscle} · {item.equipment}</p><div className="exercise-info"><span>{item.sets} Sets</span><span>{item.reps} Reps</span><span>{item.rest} sec Rest</span></div></div><button type="button" className="reset-btn" onClick={() => setRoutine(routine.filter(e => e.id !== item.id))}>Remove</button></article>)}{!today.length && <p>No exercises planned for this day.</p>}</div>

                <Link to="/exercises" className="add-exercise">
                    + Browse More Exercises
                </Link>

            </section>

            <aside>

                <div className="card routine-summary">

                    <p className="subtitle">WORKOUT SUMMARY</p>

                    <h2 className="text-xl font-bold mb-6">
                        Today's Plan
                    </h2>

                    <div className="summary-row">
                        <span>Total Exercises</span>
                        <strong>{today.length}</strong>
                    </div>

                    <div className="summary-row">
                        <span>Total Sets</span>
                        <strong>{today.reduce((sum, e) => sum + e.sets, 0)}</strong>
                    </div>

                    <div className="summary-row">
                        <span>Estimated Duration</span>
                        <strong>{today.length ? Math.round(today.reduce((sum, e) => sum + e.sets * (e.rest + e.reps * 3), 0)/60) : 0} min (est.)</strong>
                    </div>

                    <div className="summary-row">
                        <span>Difficulty</span>
                        <strong>Beginner</strong>
                    </div>

                    <div className="summary-divider"></div>

                    <p className="text-sm text-[#a5b5bd] mb-5">
                        Stay consistent and focus on proper exercise form.
                    </p>

                    <Link to="/history" className="btn w-full">
                        View Workout History
                    </Link>

                </div>

            </aside>

        </div>

        {/* Add Exercise Form */}

        <section className="card routine-form-section">

            <p className="subtitle">CUSTOMIZE YOUR PLAN</p>

            <h2 className="section-title">Add Exercise</h2>

            <p className="description">
                Choose an exercise and set your workout details.
            </p>

            <form aria-label="Add exercise form" onSubmit={addExercise}>

                <div className="routine-form-grid">

                    <div className="routine-form-group">

                        <label htmlFor="exercise-name">
                            Exercise
                        </label>

                        <select id="exercise-name" name="exercise" required defaultValue={searchParams.get("exercise") || ""}>
                            <option value="">Select Exercise</option>
                            <option value="squats">Squats</option>
                            <option value="chest">Chest Press</option>
                            <option value="tbar">T-Bar Row</option>
                            <option value="lateral">Cable Lateral Raise</option>
                            <option value="biceps">Biceps Curl</option>
                            <option value="front">Front Shoulder Raise</option>
                        </select>

                    </div>

                    <div className="routine-form-group">

                        <label htmlFor="workout-day">
                            Training Day
                        </label>

                        <select id="workout-day" name="day" required defaultValue="Monday">
                            <option value="">Select Day</option>
                            <option>Monday</option>
                            <option>Tuesday</option>
                            <option>Wednesday</option>
                            <option>Thursday</option>
                            <option>Friday</option>
                            <option>Saturday</option>
                            <option>Sunday</option>
                        </select>

                    </div>

                    <div className="routine-form-group">

                        <label htmlFor="sets">
                            Sets
                        </label>

                        <input type="number" id="sets" name="sets" required min="1" max="20" defaultValue="3" />

                    </div>

                    <div className="routine-form-group">

                        <label htmlFor="reps">
                            Reps
                        </label>

                        <input type="number" id="reps" name="reps" required min="1" max="100" defaultValue="12" />

                    </div>

                    <div className="routine-form-group">

                        <label htmlFor="rest">
                            Rest Time (seconds)
                        </label>

                        <input type="number" id="rest" name="rest" required min="0" defaultValue="60" />

                    </div>

                    <div className="routine-form-group">

                        <label htmlFor="difficulty">
                            Difficulty
                        </label>

                        <select id="difficulty" name="difficulty">
                            <option>Beginner</option>
                            <option>Intermediate</option>
                            <option>Advanced</option>
                        </select>

                    </div>

                </div>

                <div className="routine-form-actions">

                    <button type="submit" className="btn">
                        Add Exercise
                    </button>

                    <button type="reset" className="reset-btn">
                        Clear
                    </button>

                </div>

            </form>

        </section>

    </main>
        </>
    );
}
