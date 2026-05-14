const axios = require('axios');

// @desc    Generate a story using OpenRouter AI
// @route   POST /api/generate-story
// @access  Public
exports.generateStory = async (req, res, next) => {
    try {
        const { topic, genre, mood, length } = req.body;

        // Input validation
        if (!topic || !genre || !mood || !length) {
            return res.status(400).json({
                success: false,
                error: 'Please provide all required fields: topic, genre, mood, length'
            });
        }

        // Generate prompt based on instructions
        const prompt = `Write a ${length} ${genre} story about ${topic} with a ${mood} tone. Make it engaging, creative, and well-structured.`;

        // Check for API key
        if (!process.env.API_KEY) {
            console.warn("API_KEY environment variable is not set. Using a mocked response for development.");
            return res.status(200).json({
                success: true,
                story: `(MOCKED RESPONSE) This is a ${length} ${genre} story about ${topic} with a ${mood} tone.\n\nOnce upon a time... [Please configure your API_KEY in backend/.env to get real stories]`,
                prompt
            });
        }

        // Call OpenRouter API
        const response = await axios.post(
            'https://openrouter.ai/api/v1/chat/completions',
            {
                model: 'google/gemini-2.5-flash-lite', // Using user preferred model
                messages: [
                    {
                        role: 'system',
                        content: 'You are an expert creative writer and story generator.'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ]
            },
            {
                headers: {
                    'Authorization': `Bearer ${process.env.API_KEY}`,
                    'HTTP-Referer': 'http://localhost:5173', // Recommended for OpenRouter
                    'X-Title': 'AI Story Generator', // Recommended for OpenRouter
                    'Content-Type': 'application/json'
                }
            }
        );

        const story = response.data.choices[0].message.content;

        res.status(200).json({
            success: true,
            story,
            prompt
        });

    } catch (error) {
        console.error('Error generating story:', error.response?.data || error.message);
        
        // Custom error message for better frontend handling
        let errorMessage = 'Failed to generate story. Please try again.';
        if (error.response?.status === 401) {
            errorMessage = 'Invalid API key or unauthorized.';
        } else if (error.response?.status === 429) {
            errorMessage = 'Rate limit exceeded. Please wait a moment.';
        }

        res.status(500).json({
            success: false,
            error: errorMessage,
            details: error.response?.data || error.message
        });
    }
};
