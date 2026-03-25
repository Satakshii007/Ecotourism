import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Star, CheckCircle, Calendar } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ItineraryGenerator from '../components/ItineraryGenerator';
import { API_URL } from '../config/api';
import './DestinationDetails.css';

const DestinationDetails = () => {
    const { id } = useParams();
    const [destination, setDestination] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDestination = async () => {
            try {
                const res = await fetch(`${API_URL}/destinations/${id}`);
                if (!res.ok) throw new Error('Not found');
                const data = await res.json();
                setDestination(data);
            } catch (error) {
                // Fallback mock data
                // Fallback mock data
                const fallbackData = {
                    '1': {
                        _id: '1',
                        title: 'Munnar Tea Gardens',
                        description: 'Detailed description of Munnar Tea Gardens. Experience the lush green tea plantations of Munnar. Perfect for nature lovers and trekking. Enjoy the fresh air and scenic beauty.',
                        location: 'Kerala, India',
                        price: 1500,
                        sustainabilityScore: 9,
                        activities: ['Trekking', 'Tea Tasting', 'Nature Walk'],
                        images: ['https://images.unsplash.com/photo-1635756227689-01eda5140530?q=80&w=1933&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'],
                        ecoRating: 4.8
                    },
                    '2': {
                        _id: '2',
                        title: 'Coorg Coffee Estates',
                        description: 'Stay in the middle of coffee plantations and enjoy the cool climate of Coorg.',
                        location: 'Karnataka, India',
                        price: 2000,
                        sustainabilityScore: 8,
                        activities: ['Coffee Tours', 'Bird Watching', 'Camping'],
                        images: ['https://images.unsplash.com/photo-1599922760936-e840fa373d8d?q=80&w=1878&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'],
                        ecoRating: 4.5
                    },
                    '3': {
                        _id: '3',
                        title: 'Sundarbans',
                        description: 'Explore the world’s largest mangrove forest and spot the Royal Bengal Tiger. A UNESCO World Heritage site known for its unique ecosystem.',
                        location: 'West Bengal, India',
                        price: 3000,
                        sustainabilityScore: 10,
                        activities: ['Boat Safari', 'Wildlife Photography', 'Village Tour'],
                        images: ['https://images.unsplash.com/photo-1704821708356-c313bbd2e0ad?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'],
                        ecoRating: 4.9
                    }
                };

                if (fallbackData[id]) {
                    setDestination(fallbackData[id]);
                } else {
                    // Try to find by loosely matching if it's a real mongo ID that failed
                    // For now, default to null or error if not found in fallback
                    setDestination(null);
                }
            } finally {
                setLoading(false);
            }
        };
        fetchDestination();
    }, [id]);

    if (loading) return <div className="loader">Loading...</div>;
    if (!destination) return <div className="error">Destination not found</div>;

    return (
        <div className="details-page">
            <Navbar />
            <div className="container details-container">
                <div className="details-header">
                    <img src={destination.images[0]} alt={destination.title} className="details-image" />
                    <div className="details-info">
                        <h1>{destination.title}</h1>
                        <p className="location"><MapPin size={18} /> {destination.location}</p>
                        <div className="rating">
                            <Star size={20} fill="#FFD700" color="#FFD700" />
                            <span>{destination.ecoRating} / 5</span>
                        </div>
                        <div className="sustainability-badge">
                            <CheckCircle size={16} /> Sustainability Score: {destination.sustainabilityScore}/10
                        </div>
                        <p className="price-tag">₹{destination.price} <span>/ person</span></p>
                        <Link to={`/book/${destination._id}`} className="btn btn-book">
                            Book Now <Calendar size={18} />
                        </Link>
                        <ItineraryGenerator destinationName={destination.title} />
                    </div>
                </div>

                <div className="details-content">
                    <section>
                        <h2>Overview</h2>
                        <p>{destination.description}</p>
                    </section>

                    <section>
                        <h2>Activities</h2>
                        <ul className="activities-list">
                            {destination.activities.map((activity, index) => (
                                <li key={index}><CheckCircle size={16} color="var(--primary-color)" /> {activity}</li>
                            ))}
                        </ul>
                    </section>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default DestinationDetails;
