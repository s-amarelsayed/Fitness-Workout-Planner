import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [['/', 'Home'], ['/dashboard', 'Dashboard'], ['/exercises', 'Exercises'], ['/routine', 'My Routine'], ['/history', 'History'], ['/profile', 'Profile'], ['/login', 'Login'], ['/register', 'Register']];

export default function Navbar({ theme, toggleTheme }) {
    const [open, setOpen] = useState(false);
    return (
        <header>
            <nav aria-label="Main navigation" className="site-nav">
                <Link to="/" className="logo" onClick={() => setOpen(false)}>FitTrack</Link>
                <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="navigation-links" onClick={() => setOpen(!open)}>Menu</button>
                <div id="navigation-links" className={'links ' + (open ? 'menu-open' : '')}>
                    {links.map(([path, label]) => (
                        <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>{label}</NavLink>
                    ))}
                </div>
                <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label="Switch color theme">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</button>
            </nav>
        </header>
    );
}
