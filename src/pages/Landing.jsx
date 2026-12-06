import { Link } from 'react-router-dom';


export default function Landing() {

    return (
        <>
<main>

        <section className="hero-section">

            <div className="hero-content">

                <p className="subtitle">YOUR FITNESS JOURNEY STARTS HERE</p>

                <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                    Train Smarter.<br />
                    <span className="text-[#a3e635]">Get Stronger.</span>
                </h1>

                <p className="hero-description">
                    Plan your workouts, explore new exercises,
                    and track your fitness progress.
                    Everything you need in one place.
                </p>

                <div className="flex flex-wrap gap-4 mt-8">

                    <Link to="/register" className="btn">
                        Get Started
                    </Link>

                    <Link to="/exercises" className="btn-outline">
                        Explore Exercises
                    </Link>

                </div>

            </div>

            <div className="hero-visual">

                <div className="hero-box">

                    <p className="subtitle">YOUR WEEKLY PROGRESS</p>

                    <h2 className="text-2xl font-bold mb-6">
                        Keep Moving Forward
                    </h2>

                    <div className="hero-stat">
                        <span>Workouts Completed</span>
                        <strong>24</strong>
                    </div>

                    <div className="progress-track">
                        <div className="progress-fill w-[80%]"></div>
                    </div>

                    <div className="hero-stat mt-7">
                        <span>Weekly Goal</span>
                        <strong>5 / 6 Days</strong>
                    </div>

                    <div className="progress-track">
                        <div className="progress-fill w-[83%]"></div>
                    </div>

                    <div className="hero-stat mt-7">
                        <span>Active Streak</span>
                        <strong>7 Days</strong>
                    </div>

                </div>

            </div>

        </section>

        <section className="container">

            <div className="text-center mb-10">

                <p className="subtitle">WHY FITTRACK?</p>

                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Everything You Need to Improve
                </h2>

                <p className="text-[#a5b5bd] max-w-xl mx-auto">
                    Simple tools to help you stay organized,
                    consistent, and focused on your goals.
                </p>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <article className="card feature-card">

                    <div className="feature-icon">01</div>

                    <h3 className="text-xl font-bold mb-3">
                        Exercise Library
                    </h3>

                    <p>
                        Discover exercises for different muscle groups
                        and learn how to perform them correctly.
                    </p>

                    <Link to="/exercises" className="feature-link">
                        Browse Exercises →
                    </Link>

                </article>

                <article className="card feature-card">

                    <div className="feature-icon">02</div>

                    <h3 className="text-xl font-bold mb-3">
                        Workout Planner
                    </h3>

                    <p>
                        Organize your training days and create
                        a routine that matches your fitness goals.
                    </p>

                    <Link to="/routine" className="feature-link">
                        View Planner →
                    </Link>

                </article>

                <article className="card feature-card">

                    <div className="feature-icon">03</div>

                    <h3 className="text-xl font-bold mb-3">
                        Track Progress
                    </h3>

                    <p>
                        Follow your workout history and see
                        how your performance improves over time.
                    </p>

                    <Link to="/dashboard" className="feature-link">
                        View Dashboard →
                    </Link>

                </article>

            </div>

        </section>

        <section className="container pt-8">

            <div className="text-center mb-10">

                <p className="subtitle">GET STARTED</p>

                <h2 className="text-3xl md:text-4xl font-bold">
                    Three Simple Steps
                </h2>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div className="step-card">
                    <div className="step-number">1</div>

                    <h3>Create an Account</h3>

                    <p>
                        Join FitTrack and set up your fitness profile.
                    </p>
                </div>

                <div className="step-card">
                    <div className="step-number">2</div>

                    <h3>Build Your Routine</h3>

                    <p>
                        Choose your exercises and organize your week.
                    </p>
                </div>

                <div className="step-card">
                    <div className="step-number">3</div>

                    <h3>Track Your Results</h3>

                    <p>
                        Follow your progress and stay consistent.
                    </p>
                </div>

            </div>

        </section>

        <section className="container">

            <div className="cta-box text-center">

                <p className="subtitle">READY TO BEGIN?</p>

                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Start Your Fitness Journey Today
                </h2>

                <p className="text-[#a5b5bd] mb-7">
                    Build better habits and work toward your goals.
                </p>

                <Link to="/register" className="btn">
                    Create Your Account
                </Link>

            </div>

        </section>

    </main>

    <footer>
        <p>© 2026 FitTrack. Train Better Every Day.</p>
    </footer>
        </>
    );
}
