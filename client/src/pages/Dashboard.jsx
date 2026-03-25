import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Dashboard.css';

const Dashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [bookings, setBookings] = useState([]);
    // Admin stats
    const [stats, setStats] = useState({ users: 120, bookings: 45, destinations: 12 });

    useEffect(() => {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        if (!userInfo) {
            navigate('/login');
            return;
        }
        setUser(userInfo);

        // Mock fetch bookings
        const mockBookings = JSON.parse(localStorage.getItem('mockBookings') || '[]');
        setBookings(mockBookings);
    }, [navigate]);

    if (!user) return <div>Loading...</div>;

    return (
        <div className="dashboard-page">
            <Navbar />
            <div className="container dashboard-container">
                <div className="dashboard-header">
                    <h1>Hello, {user.name}</h1>
                    <p>Welcome to your {user.role === 'admin' ? 'Admin' : 'Personal'} Dashboard</p>
                </div>

                {user.role === 'admin' ? (
                    <div className="admin-section">
                        <h2>Overview</h2>
                        <div className="stats-grid">
                            <div className="stat-card">
                                <h3>Total Users</h3>
                                <p className="stat-value">{stats.users}</p>
                            </div>
                            <div className="stat-card">
                                <h3>Total Bookings</h3>
                                <p className="stat-value">{stats.bookings}</p>
                            </div>
                            <div className="stat-card">
                                <h3>Destinations</h3>
                                <p className="stat-value">{stats.destinations}</p>
                            </div>
                        </div>

                        <h2 className="section-title">Manage Content</h2>
                        <div className="admin-actions">
                            <button className="btn btn-action">Add Destination</button>
                            <button className="btn btn-action">Manage Users</button>
                        </div>
                    </div>
                ) : (
                    <div className="user-section">
                        <h2>Your Bookings</h2>
                        {bookings.length > 0 ? (
                            <div className="bookings-list">
                                {bookings.map((booking, index) => (
                                    <div key={index} className="booking-card">
                                        <h3>{booking.destinationTitle || 'Eco Destination'}</h3>
                                        <p>Date: {booking.date}</p>
                                        <p>Guests: {booking.guests}</p>
                                        <p>Total: ₹{booking.totalPrice}</p>
                                        <span className={`status ${booking.status}`}>{booking.status}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p>No active bookings found. <a href="/destinations">Book your first trip!</a></p>
                        )}
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default Dashboard;
