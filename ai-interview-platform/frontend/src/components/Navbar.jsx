import React, { useContext, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import { removeToken } from '../utils/auth';

export default function Navbar() {
    const { user, setUser } = useContext(AuthContext);
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    const logout = () => {
        removeToken();
        setUser(null);
        navigate('/');
    };

    return (
        <nav className="bg-white shadow sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <Link to="/" className="text-primary font-bold text-xl">AI Interview</Link>
                <div className="hidden md:flex space-x-6">
                    <NavLink to="/" className={({ isActive }) => isActive ? 'text-primary font-semibold' : 'text-secondary'}>Home</NavLink>
                    <NavLink to="/about" className={({ isActive }) => isActive ? 'text-primary font-semibold' : 'text-secondary'}>About</NavLink>
                    <NavLink to="/features" className={({ isActive }) => isActive ? 'text-primary font-semibold' : 'text-secondary'}>Features</NavLink>
                    {!user && <>
                        <NavLink to="/login" className={({ isActive }) => isActive ? 'text-primary font-semibold' : 'text-secondary'}>Login</NavLink>
                        <NavLink to="/register" className={({ isActive }) => isActive ? 'text-primary font-semibold' : 'text-secondary'}>Register</NavLink>
                    </>}
                    {user && <>
                        <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'text-primary font-semibold' : 'text-secondary'}>Dashboard</NavLink>
                        <button onClick={logout} className="text-secondary hover:text-primary">Logout</button>
                    </>}
                </div>
                <button className="md:hidden text-primary" onClick={() => setMenuOpen(!menuOpen)}>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
     