import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';

export default function Dashboard() {

    return (
        <>
<main className="container">

        <p className="subtitle">YOUR FITNESS OVERVIEW</p>
        <h1>Dashboard</h1>

        <p className="description">
            Track your workouts, check your progress,
            and stay motivated.
        </p>

        <section className="stats-grid" aria-label="Workout statistics">

            <StatCard title="Total Workouts" value="24" description="Completed workouts" />

            <StatCard title="Active Streak" value="7" description="Consecutive days" />

            <StatCard title="Calories Burned" value="4,850" description="Total estimated calories" />

        </section>

        <section className="charts-grid" aria-label="Workout charts">

            <div className="card chart-card">

                <h2>Weekly Activity</h2>
                <p>Workout duration during the week</p>

                <div className="bar-chart"
                     role="img"
                     aria-label="Weekly workout activity: Monday 50 percent, Tuesday 75 percent, Wednesday 60 percent, Thursday 90 percent, Friday 65 percent, Saturday 100 percent, Sunday 40 percent.">

                    <div className="bar-item">
                        <div className="bar" style={{ height: "50%" }}></div>
                        <span>Mon</span>
                    </div>

                    <div className="bar-item">
                        <div className="bar" style={{ height: "75%" }}></div>
                        <span>Tue</span>
                    </div>

                    <div className="bar-item">
                        <div className="bar" style={{ height: "60%" }}></div>
                        <span>Wed</span>
                    </div>

                    <div className="bar-item">
                        <div className="bar" style={{ height: "90%" }}></div>
                        <span>Thu</span>
                    </div>

                    <div className="bar-item">
                        <div className="bar" style={{ height: "65%" }}></div>
                        <span>Fri</span>
                    </div>

                    <div className="bar-item">
                        <div className="bar" style={{ height: "100%" }}></div>
                        <span>Sat</span>
                    </div>

                    <div className="bar-item">
                        <div className="bar" style={{ height: "40%" }}></div>
                        <span>Sun</span>
                    </div>

                </div>

            </div>

            <div className="card chart-card">

                <h2>Muscle Distribution</h2>
                <p>Your workout focus</p>

                <div className="donut-chart"
                     role="img"
                     aria-label="Muscle distribution: Chest 35 percent, Legs 30 percent, Back 20 percent, Shoulders 15 percent.">

                    <div className="donut-center">
                        <strong>100%</strong>
                        <span>Activity</span>
                    </div>

                </div>

                <div className="chart-legend">

                    <div>
                        <span className="dot chest"></span>
                        Chest - 35%
                    </div>

                    <div>
                        <span className="dot legs"></span>
                        Legs - 30%
                    </div>

                    <div>
                        <span className="dot back"></span>
                        Back - 20%
                    </div>

                    <div>
                        <span className="dot shoulders"></span>
                        Shoulders - 15%
                    </div>

                </div>

            </div>

        </section>

        <h2 className="section-title">Recent Workouts</h2>

        <section className="recent-workouts" aria-label="Recent workouts">

            <div className="workout-card">

                <div>
                    <h3>Chest Press</h3>
                    <p>Chest Workout</p>
                </div>

                <span>3 Sets × 12 Reps</span>

            </div>

            <div className="workout-card">

                <div>
                    <h3>Squats</h3>
                    <p>Leg Workout</p>
                </div>

                <span>3 Sets × 12 Reps</span>

            </div>

            <div className="workout-card">

                <div>
                    <h3>T-Bar Row</h3>
                    <p>Back Workout</p>
                </div>

                <span>3 Sets × 12 Reps</span>

            </div>

        </section>

        <div className="dashboard-action">
            <Link to="/exercises" className="btn">
                Explore Exercises
            </Link>
        </div>

    </main>
        </>
    );
}
