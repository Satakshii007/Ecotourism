import { Link } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';
import './DestinationCard.css';

const DestinationCard = ({ destination }) => {
    return (
        <div className="destination-card">
            <img src={destination.images[0]} alt={destination.title} className="card-image" />
            <div className="card-content">
                <div className="card-header">
                    <h3>{destination.title}</h3>
                    <div className="rating">
                        <Star size={16} fill="#FFD700" color="#FFD700" />
                        <span>{destination.ecoRating}</span>
                    </div>
                </div>
                <p className="location"><MapPin size={16} /> {destination.location}</p>
                <div className="card-footer">
                    <span className="price">₹{destination.price} <small>/ person</small></span>
                    <Link to={`/destinations/${destination._id}`} className="btn btn-view">
                        View Details
                    </Link>
                </div>
            </div>
            <div className="eco-badge">
                Sustainability: {destination.sustainabilityScore}/10
            </div>
        </div>
    );
};

export default DestinationCard;
