const { GoogleGenAI } = require('@google/genai');

// Initialize the Gemini SDK
// We pass the apiKey explicitly to prevent crash if it is undefined initially
const getAIClient = () => {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error('GEMINI_API_KEY is not set in .env file');
    }
    return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
};

exports.generateChatResponse = async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        const ai = getAIClient();

        // We use gemini-2.5-flash as it's the recommended model for general text tasks
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: message,
            config: {
                systemInstruction: "You are a helpful, enthusiastic Eco-Tourism Guide. You promote sustainable travel, low-carbon transport, and respecting local cultures. Keep your responses concise (2-3 sentences max) unless asked for details.",
                temperature: 0.7,
            }
        });

        res.json({ reply: response.text });
    } catch (error) {
        console.error('Error generating AI response:', error);
        
        // Handle specific API key errors gracefully
        if (error.message && error.message.includes('API key')) {
             return res.status(500).json({ error: 'AI Error: Invalid or missing API key. Please check your .env file.' });
        }
        res.status(500).json({ error: 'Failed to generate AI response' });
    }
};

exports.generateItinerary = async (req, res) => {
    try {
        const { destination, days = 3 } = req.body;

        if (!destination) {
            return res.status(400).json({ error: 'Destination is required' });
        }

        const prompt = `Generate a ${days}-day eco-friendly itinerary for ${destination}. 
        Focus on sustainable travel, local culture, and low-impact activities.
        Format the response in JSON with the following structure:
        {
          "title": "Itinerary Title",
          "summary": "A short summary",
          "days": [
            {
              "day": 1,
              "title": "Day Title",
              "activities": ["Activity 1", "Activity 2"]
            }
          ]
        }
        Do not wrap the JSON in markdown blocks (e.g. no \`\`\`json). Return ONLY valid JSON.`;

        const ai = getAIClient();

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                temperature: 0.6,
            }
        });

        const jsonString = response.text.replace(/```json/g, '').replace(/```/g, '').trim();
        const itineraryData = JSON.parse(jsonString);

        res.json({ itinerary: itineraryData });
    } catch (error) {
        console.error('Error generating itinerary:', error);
        res.status(500).json({ error: 'Failed to generate itinerary. Please try again.' });
    }
};
