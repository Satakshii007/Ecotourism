import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Map, User } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();
    // Placeholder for auth state
    const user = JSON.parse(localStorage.getItem('userInfo'));

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link to="/" className="nav-logo">
                    <Map size={24} /> EcoTrip
                </Link>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/destinations">Destinations</Link>
                    <Link to="/about">About</Link>

                    {user ? (
                        <>
                            {user.role === 'admin' && <Link to="/admin">Admin</Link>}
                            <Link to="/dashboard" className="user-link">
                                <User size={18} /> {user.name.split(' ')[0]}
                            </Link>
                            <button onClick={handleLogout} className="btn-logout">
                                <LogOut size={18} />
                            </button>
                        </>
                    ) : (
                        <Link to="/login" className="btn btn-login">Login</Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
