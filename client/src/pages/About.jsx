import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const About = () => {
    return (
        <div className="about-page">
            <Navbar />
            <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}>
                <h1 style={{ color: 'var(--primary-color)', marginBottom: '20px' }}>About EcoTrip</h1>
                <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.2rem', color: '#555' }}>
                    EcoTrip is a platform dedicated to sustainable tourism. We believe that travel should be enriching not just for the traveler, but for the destination as well.
                </p>
                <div style={{ marginTop: '40px' }}>
                    <h2>Our Mission</h2>
                    <p>To promote eco-friendly destinations and empower local communities through responsible tourism.</p>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default About;
