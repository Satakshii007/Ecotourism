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
        Focus on sustainable travel, local culture, and low-impact activities.`;

        const ai = getAIClient();

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                temperature: 0.6,
                responseMimeType: "application/json",
                responseSchema: {
                    type: "OBJECT",
                    properties: {
                        title: { type: "STRING" },
                        summary: { type: "STRING" },
                        days: {
                            type: "ARRAY",
                            items: {
                                type: "OBJECT",
                                properties: {
                                    day: { type: "INTEGER" },
                                    title: { type: "STRING" },
                                    activities: {
                                        type: "ARRAY",
                                        items: { type: "STRING" }
                                    }
                                },
                                required: ["day", "title", "activities"]
                            }
                        }
                    },
                    required: ["title", "summary", "days"]
                }
            }
        });

        // The response text is guaranteed to be valid JSON by the model due to responseSchema
        const itineraryData = JSON.parse(response.text);

        res.json({ itinerary: itineraryData });
    } catch (error) {
        console.error('Error generating itinerary:', error);
        
        // Handle specific API key errors gracefully
        if (error.message && error.message.includes('API key')) {
             return res.status(500).json({ error: 'AI Error: Invalid or missing API key. Please check your .env file and restart the server.' });
        }
        res.status(500).json({ error: 'Failed to generate itinerary. Please try again.' });
    }
};
