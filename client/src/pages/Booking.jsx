import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { API_URL } from '../config/api';
import './Booking.css';

const Booking = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [destination, setDestination] = useState(null);
    const [date, setDate] = useState('');
    const [guests, setGuests] = useState(1);

    useEffect(() => {
        // Fetch destination details
        const fetchDestination = async () => {
            try {
                // Try fetching from API
                const res = await fetch(`${API_URL}/destinations/${id}`);
                if (res.ok) {
                    const data = await res.json();
                    setDestination(data);
                } else {
                    throw new Error('Failed to fetch');
                }
            } catch (error) {
                // Mock data
                setDestination({
                    _id: id,
                    title: 'Munnar Tea Gardens', // Should match ID theoretically but simplifying for mock
                    price: 1500
                });
            }
        };
        fetchDestination();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const totalPrice = destination ? destination.price * guests : 0;

        const bookingData = {
            destination: id,
            date,
            guests,
            totalPrice
        };

        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            if (!userInfo || !userInfo.token) {
                alert('Please login to book');
                navigate('/login');
                return;
            }

            const res = await fetch(`${API_URL}/bookings`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${userInfo.token}`
                },
                body: JSON.stringify(bookingData)
            });

            if (res.ok) {
                alert('Booking Successful!');
                navigate('/dashboard');
            } else {
                throw new Error('Booking failed');
            }
        } catch (error) {
            console.error(error);
            // Mock success
            alert('Booking feature requires backend. Simulating success...');

            // Save to local storage for demo
            const existingBookings = JSON.parse(localStorage.getItem('mockBookings') || '[]');
            existingBookings.push({ ...bookingData, destinationTitle: destination?.title, status: 'confirmed' });
            localStorage.setItem('mockBookings', JSON.stringify(existingBookings));

            navigate('/dashboard');
        }
    };

    if (!destination) return <div>Loading...</div>;

    return (
        <div className="booking-page">
            <Navbar />
            <div className="container booking-container">
                <h2>Book your trip to {destination.title}</h2>
                <form onSubmit={handleSubmit} className="booking-form">
                    <div className="form-group">
                        <label>Date</label>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Number of Guests</label>
                        <input
                            type="number"
                            min="1"
                            value={guests}
                            onChange={(e) => setGuests(parseInt(e.target.value))}
                            required
                        />
                    </div>
                    <div className="price-summary">
                        <h3>Total Price: ₹{destination.price * guests}</h3>
                    </div>
                    <button type="submit" className="btn btn-full">Confirm Booking</button>
                </form>
            </div>
            <Footer />
        </div>
    );
};

export default Booking;
