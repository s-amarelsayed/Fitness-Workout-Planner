import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import Button from '../components/Button';

export default function Login() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();
    function handleSubmit(e) {
        e.preventDefault();
        navigate('/dashboard');
    }
    return (
        <>
<main className="auth-container">

        <div className="auth-card">

            <p className="subtitle">WELCOME BACK</p>

            <h1>Login</h1>

            <p className="auth-description">
                Sign in to continue your fitness journey.
            </p>

            <form onSubmit={handleSubmit}>

                <Input label="Email Address" type="email" id="email" placeholder="Enter your email" autoComplete="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} />

                <Input label="Password" type="password" id="password" placeholder="Enter your password" autoComplete="current-password" required value={form.password} onChange={e => setForm({...form, password: e.target.value})} />

                <div className="form-options">

                    <label className="remember">
                        <input type="checkbox" />
                        Remember me
                    </label>

                    <button type="button" className="forgot" onClick={() => setError("Password reset is not connected in this demo.")}>Forgot password?</button>

                </div>

                <Button type="submit" className="btn auth-btn">
                    Login
                </Button>

            {error && <p className="form-message" role="alert">{error}</p>}
            </form>

            <p className="auth-footer">
                Don't have an account?
                <Link to="/register">Create Account</Link>
            </p>

        </div>

    </main>
        </>
    );
}
