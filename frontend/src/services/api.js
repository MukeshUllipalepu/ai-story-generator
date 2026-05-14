import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const generateStory = async (data) => {
    try {
        const response = await api.post('/generate-story', data);
        return response.data;
    } catch (error) {
        if (error.response && error.response.data) {
            throw new Error(error.response.data.error || 'Failed to generate story');
        }
        throw new Error('Network error or server is unreachable. Please check if the backend is running.');
    }
};
