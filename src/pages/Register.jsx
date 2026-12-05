import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';

export default function Register() {
    const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();
    function handleSubmit(e) {
        e.preventDefault();
        if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
        navigate('/login');
    }
    return (
        <>
<main className="auth-container">

        <div className="auth-card">

            <p className="subtitle">START YOUR JOURNEY</p>

            <h1>Create Account</h1>

            <p className="auth-description">
                Join FitTrack and start tracking your progress.
            </p>

            <form onSubmit={handleSubmit}>

                <Input label="Full Name" type="text" id="name" placeholder="Enter your full name" autoComplete="name" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} />

                <Input label="Email Address" type="email" id="email" placeholder="Enter your email" autoComplete="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} />

                <Input label="Password" type="password" id="password" placeholder="Create a password" autoComplete="new-password" minLength="8" required value={form.password} onChange={e => setForm({...form, password: e.target.value})} />

                <Input label="Confirm Password" type="password" id="confirm-password" placeholder="Confirm your password" autoComplete="new-password" minLength="8" required value={form.confirm} onChange={e => setForm({...form, confirm: e.target.value})} />

                <label className="terms">
                    <input type="checkbox" required />
                    I agree to the Terms and Conditions
                </label>

                <Button type="submit" className="btn auth-btn">
                    Create Account
                </Button>

            {error && <p className="form-message" role="alert">{error}</p>}
            </form>

            <p className="auth-footer">
                Already have an account?
                <Link to="/login">Login</Link>
            </p>

        </div>

    </main>
        </>
    );
}
