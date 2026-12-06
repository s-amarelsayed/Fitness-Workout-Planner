import { Link } from 'react-router-dom';
import { useState } from 'react';
import Input from '../components/Input';
import Button from '../components/Button';

export default function Profile({ profile, setProfile }) {
    const [draft, setDraft] = useState(profile);
    const [saved, setSaved] = useState(false);
    function saveProfile(e) { e.preventDefault(); setProfile(draft); setSaved(true); }
    return (
        <>
<main className="container">

        <p className="subtitle">YOUR ACCOUNT</p>

        <h1>My Profile</h1>

        <p className="description">
            View your personal information, fitness goals,
            and workout achievements.
        </p>

        <section className="card mb-7">

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">

                <div className="profile-avatar" aria-label={profile.name + " initials"}>

                    {profile.name.split(" ").map(part => part[0]).join("").slice(0, 2).toUpperCase()}

                </div>

                <div className="text-center sm:text-left flex-1">

                    <h2 className="text-2xl font-bold mb-1">
                        {profile.name}
                    </h2>

                    <p className="text-[#a5b5bd] mb-3">
                        {profile.email}
                    </p>

                    <span className="routine-badge">
                        Active Member
                    </span>

                </div>

                <Link to="/dashboard" className="btn-outline">
                    View Dashboard
                </Link>

            </div>

        </section>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10"
                 aria-label="Profile statistics">

            <div className="card profile-stat">
                <h3>Total Workouts</h3>
                <p className="number">24</p>
                <span>Completed Sessions</span>
            </div>

            <div className="card profile-stat">
                <h3>Active Streak</h3>
                <p className="number">7</p>
                <span>Consecutive Days</span>
            </div>

            <div className="card profile-stat">
                <h3>Calories Burned</h3>
                <p className="number">4,850</p>
                <span>Estimated Calories</span>
            </div>

        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            <section className="card">

                <h2 className="text-xl font-bold mb-6">
                    Personal Information
                </h2>

                <div className="profile-row">
                    <span>Full Name</span>
                    <strong>{profile.name}</strong>
                </div>

                <div className="profile-row">
                    <span>Email</span>
                    <strong>{profile.email}</strong>
                </div>

                <div className="profile-row">
                    <span>Age</span>
                    <strong>22 Years</strong>
                </div>

                <div className="profile-row">
                    <span>Height</span>
                    <strong>178 cm</strong>
                </div>

                <div className="profile-row">
                    <span>Weight</span>
                    <strong>75 kg</strong>
                </div>

            </section>

            <section className="card">

                <h2 className="text-xl font-bold mb-6">
                    Fitness Goals
                </h2>

                <div className="profile-row">
                    <span>Main Goal</span>
                    <strong>Build Muscle</strong>
                </div>

                <div className="profile-row">
                    <span>Experience</span>
                    <strong>Beginner</strong>
                </div>

                <div className="profile-row">
                    <span>Weekly Target</span>
                    <strong>5 Days</strong>
                </div>

                <div className="profile-row">
                    <span>Training Type</span>
                    <strong>Strength Training</strong>
                </div>

                <div className="mt-7">

                    <div className="flex justify-between mb-3 text-sm">
                        <span className="text-[#a5b5bd]">Weekly Progress</span>
                        <span className="text-[#a3e635] font-bold">80%</span>
                    </div>

                    <div className="progress-track"
                         role="progressbar"
                         aria-label="Weekly progress"
                         aria-valuenow="80"
                         aria-valuemin="0"
                         aria-valuemax="100">
                        <div className="progress-fill w-[80%]"></div>
                    </div>

                </div>

            </section>

        </div>

        <section className="card mt-7">

            <h2 className="text-xl font-bold mb-3">
                Keep Up the Good Work!
            </h2>

            <p className="mb-6">
                Stay focused on your goals and keep improving
                one workout at a time.
            </p>

            <div className="flex flex-wrap gap-4">

                <Link to="/routine" className="btn">
                    My Workout Routine
                </Link>

                <Link to="/history" className="btn-outline">
                    Workout History
                </Link>

            </div>

        </section>

    <section className="card mb-7"><h2>Edit profile (demo)</h2><form onSubmit={saveProfile}><Input id="profile-name" label="Full name" required value={draft.name} onChange={e => setDraft({...draft, name: e.target.value})}/><Input id="profile-email" label="Email" type="email" required value={draft.email} onChange={e => setDraft({...draft, email: e.target.value})}/><Button type="submit">Save changes</Button>{saved && <p role="status">Profile updated for this session.</p>}</form></section></main>
        </>
    );
}
