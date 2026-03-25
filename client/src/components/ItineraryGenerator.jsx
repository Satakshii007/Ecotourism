import React, { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { API_URL } from '../config/api';
import './ItineraryGenerator.css';

const ItineraryGenerator = ({ destinationName }) => {
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${API_URL}/ai/itinerary`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ destination: destinationName, days: 3 })
      });

      const data = await response.json();

      if (response.ok) {
        setItinerary(data.itinerary);
      } else {
        setError(data.error || 'Failed to generate itinerary. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred. Check your connection server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="itinerary-generator">
      {!itinerary && !loading && !error && (
        <button className="btn btn-ai-generate" onClick={handleGenerate}>
          <Sparkles size={18} /> Generate 3-Day Eco-Itinerary
        </button>
      )}

      {loading && (
        <div className="ai-loading">
          <Loader2 className="spinner" size={24} />
          <p>AI is planning your sustainable trip...</p>
        </div>
      )}

      {error && (
        <div className="ai-error">
          <p>{error}</p>
          <button className="btn-retry" onClick={handleGenerate}>Try Again</button>
        </div>
      )}

      {itinerary && !loading && (
        <div className="itinerary-result fadeIn">
          <div className="itinerary-header">
            <h3>{itinerary.title}</h3>
            <p>{itinerary.summary}</p>
          </div>
          
          <div className="itinerary-days">
            {itinerary.days.map((dayPlan, index) => (
              <div key={index} className="itinerary-day-card">
                <h4>Day {dayPlan.day}: {dayPlan.title}</h4>
                <ul>
                  {dayPlan.activities.map((act, i) => (
                    <li key={i}>{act}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ItineraryGenerator;
