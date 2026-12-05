import { useEffect, useLayoutEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import exercises from './data/exercises';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ExerciseLibrary from './pages/ExerciseLibrary';
import ExerciseDetails from './pages/ExerciseDetails';
import RoutineBuilder from './pages/RoutineBuilder';
import Profile from './pages/Profile';
import WorkoutHistory from './pages/WorkoutHistory';

export default function App() {
    const { pathname } = useLocation();
    const [routine, setRoutine] = useState(() => ['chest','lateral','front'].map((id, i) => ({...exercises.find(e => e.id === id), id: i, day: 'Monday', sets: 3, reps: i === 2 ? 10 : 12, rest: i === 0 ? 60 : 45})));
    const [profile, setProfile] = useState({name: 'John Doe', email: 'john@example.com'});
    const [theme, setTheme] = useState(() => localStorage.getItem('fittrack-theme') === 'light' ? 'light' : 'dark');
    useLayoutEffect(() => {
        const group = ['/login','/register','/dashboard'].includes(pathname) ? 1 : (pathname.startsWith('/exercises') || pathname === '/history') ? 3 : 2;
        document.getElementById('phase2-css').href = '/output_' + group + '.css';
        document.getElementById('extra-css').href = '/phase2_extra.css';
        document.getElementById('react-css').href = '/react.css';
        document.documentElement.dataset.theme = theme;
        document.getElementById('theme-css').href = '/light_' + group + '.css';
        localStorage.setItem('fittrack-theme', theme);
    }, [pathname, theme]);
    useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
    function toggleTheme() { setTheme(theme === 'dark' ? 'light' : 'dark'); }
    return <><Navbar key={pathname} theme={theme} toggleTheme={toggleTheme}/><Routes>
        <Route path="/" element={<Landing/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/exercises" element={<ExerciseLibrary/>}/>
        <Route path="/exercises/:id" element={<ExerciseDetails/>}/>
        <Route path="/routine" element={<RoutineBuilder routine={routine} setRoutine={setRoutine}/>}/>
        <Route path="/profile" element={<Profile profile={profile} setProfile={setProfile}/>}/>
        <Route path="/history" element={<WorkoutHistory/>}/>
        <Route path="*" element={<Navigate to="/" replace/>}/>
    </Routes></>;
}
