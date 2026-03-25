import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-section">
                    <h3>EcoTrip</h3>
                    <p>Connecting you with nature's best kept secrets while preserving them for future generations.</p>
                </div>
                <div className="footer-section">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/destinations">Destinations</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Contact</h4>
                    <p>Email: hello@ecotrip.com</p>
                    <p>Phone: +91 98765 43210</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2024 Eco-Tourism Management System. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
