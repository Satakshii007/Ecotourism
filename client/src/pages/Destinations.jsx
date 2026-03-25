import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DestinationCard from '../components/DestinationCard';
import { API_URL } from '../config/api';
import './Destinations.css';

const Destinations = () => {
    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchDestinations = async () => {
            // Mock data fallback if API fails (since seeding failed)
            try {
                const res = await fetch(`${API_URL}/destinations`);
                if (!res.ok) throw new Error('Failed to fetch');
                const data = await res.json();
                setDestinations(data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                // Fallback dummy data
                setDestinations([
                    {
                        _id: '1',
                        title: 'Munnar Tea Gardens',
                        description: 'Experience the lush green tea plantations.',
                        location: 'Kerala, India',
                        price: 1500,
                        sustainabilityScore: 9,
                        images: ['https://images.unsplash.com/photo-1635756227689-01eda5140530?q=80&w=1933&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'],
                        ecoRating: 4.8
                    },
                    {
                        _id: '2',
                        title: 'Coorg Coffee Estates',
                        description: 'Stay in the middle of coffee plantations and enjoy the cool climate of Coorg.',
                        location: 'Karnataka, India',
                        price: 2000,
                        sustainabilityScore: 8,
                        images: ['https://images.unsplash.com/photo-1599922760936-e840fa373d8d?q=80&w=1878&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'],
                        ecoRating: 4.5
                    },
                    {
                        _id: '3',
                        title: 'Sundarbans',
                        description: 'Largest mangrove forest.',
                        location: 'West Bengal, India',
                        price: 3000,
                        sustainabilityScore: 10,
                        images: ['https://images.unsplash.com/photo-1704821708356-c313bbd2e0ad?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'],
                        ecoRating: 4.9
                    }
                ]);
                setError('Using offline data');
                setLoading(false);
            }
        };

        fetchDestinations();
    }, []);

    const filteredDestinations = destinations.filter(dest => 
        dest.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        dest.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="destinations-page">
            <Navbar />
            <div className="container" style={{ padding: '40px 20px' }}>
                <h1 className="page-title">Explore Eco-Friendly Destinations</h1>
                
                <div className="search-container">
                    <Search className="search-icon" size={20} />
                    <input 
                        type="text" 
                        placeholder="Search by location or name... (e.g. Kerala, Sundarbans)" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                </div>

                {loading ? (
                    <p>Loading...</p>
                ) : (
                    <>
                        <div className="destinations-grid">
                            {filteredDestinations.length > 0 ? (
                                filteredDestinations.map(dest => (
                                    <DestinationCard key={dest._id} destination={dest} />
                                ))
                            ) : (
                                <p className="no-results">No destinations found matching "{searchTerm}"</p>
                            )}
                        </div>
                    </>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default Destinations;
