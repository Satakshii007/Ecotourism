import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Contact = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="contact-page">
            <Navbar />
            <div className="container" style={{ padding: '60px 20px', maxWidth: '600px' }}>
                <h1 style={{ color: 'var(--primary-color)', marginBottom: '30px', textAlign: 'center' }}>Contact Us</h1>

                {submitted ? (
                    <div style={{ padding: '20px', background: '#e8f5e9', color: '#2e7d32', borderRadius: '5px', textAlign: 'center' }}>
                        <h3>Thank you!</h3>
                        <p>We have received your message and will get back to you shortly.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} style={{ background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }}>
                        <div className="form-group">
                            <label>Name</label>
                            <input type="text" required style={{ width: '100%', padding: '10px', marginTop: '5px', borderRadius: '5px', border: '1px solid #ddd' }} />
                        </div>
                        <div className="form-group" style={{ marginTop: '15px' }}>
                            <label>Email</label>
                            <input type="email" required style={{ width: '100%', padding: '10px', marginTop: '5px', borderRadius: '5px', border: '1px solid #ddd' }} />
                        </div>
                        <div className="form-group" style={{ marginTop: '15px' }}>
                            <label>Message</label>
                            <textarea required rows="5" style={{ width: '100%', padding: '10px', marginTop: '5px', borderRadius: '5px', border: '1px solid #ddd' }}></textarea>
                        </div>
                        <button type="submit" className="btn" style={{ width: '100%', marginTop: '20px', padding: '12px', fontSize: '1rem' }}>Send Message</button>
                    </form>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default Contact;
