import { Link } from 'react-router-dom';


export default function WorkoutHistory() {

    return (
        <>
<main className="container">

        <p className="subtitle">YOUR PROGRESS</p>
        <h1>Workout History</h1>
        <p className="description">A simple overview of your workouts.</p>

        <section className="stats-grid">

            <div className="card">
                <h2>Total Workouts</h2>
                <p className="number">6</p>
                <p>Completed workouts</p>
            </div>

            <div className="card">
                <h2>Total Sets</h2>
                <p className="number">18</p>
                <p>Sets completed</p>
            </div>

            <div className="card">
                <h2>Total Reps</h2>
                <p className="number">216</p>
                <p>Repetitions completed</p>
            </div>

        </section>

        <h2 className="section-title">Recent Workouts</h2>

        <section className="history-list">

            <div className="history-card">
                <h3>Squats</h3>
                <p>Legs</p>
                <span>3 Sets × 12 Reps</span>
            </div>

            <div className="history-card">
                <h3>Chest Press</h3>
                <p>Chest</p>
                <span>3 Sets × 12 Reps</span>
            </div>

            <div className="history-card">
                <h3>T-Bar Row</h3>
                <p>Back</p>
                <span>3 Sets × 12 Reps</span>
            </div>

            <div className="history-card">
                <h3>Cable Lateral Raise</h3>
                <p>Shoulders</p>
                <span>3 Sets × 12 Reps</span>
            </div>

            <div className="history-card">
                <h3>Biceps Curl</h3>
                <p>Biceps</p>
                <span>3 Sets × 12 Reps</span>
            </div>

            <div className="history-card">
                <h3>Front Shoulder Raise</h3>
                <p>Shoulders</p>
                <span>3 Sets × 12 Reps</span>
            </div>

        </section>

    </main>
        </>
    );
}
