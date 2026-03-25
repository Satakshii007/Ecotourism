import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Map, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Home.css';

const Home = () => {
    return (
        <div className="home-page">
            <Navbar />

            <header className="hero">
                <div className="container hero-content">
                    <h1>Discover Nature's Beauty Responsibly</h1>
                    <p>Experience sustainable travel that supports local communities and protects the environment.</p>
                    <Link to="/destinations" className="btn btn-hero">
                        Explore Destinations <ArrowRight size={18} />
                    </Link>
                </div>
                <div className="hero-overlay"></div>
            </header>

            <section className="container why-section">
                <h2>Why Eco-Tourism?</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <Leaf size={40} className="feature-icon" />
                        <h3>Sustainability</h3>
                        <p>Minimize your carbon footprint and preserve natural habitats.</p>
                    </div>
                    <div className="feature-card">
                        <Users size={40} className="feature-icon" />
                        <h3>Local Communities</h3>
                        <p>Directly support local economies and cultural preservation.</p>
                    </div>
                    <div className="feature-card">
                        <Map size={40} className="feature-icon" />
                        <h3>Authentic Experience</h3>
                        <p>Connect deeper with nature and local traditions.</p>
                    </div>
                </div>
            </section>

            <section className="cta-section">
                <div className="container">
                    <h2>Ready for your next adventure?</h2>
                    <p>Join thousands of eco-conscious travelers.</p>
                    <Link to="/signup" className="btn btn-outline">Join Now</Link>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Home;
