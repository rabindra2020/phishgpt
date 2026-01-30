import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000',
});

export const scanItem = async (content: string, type: 'url' | 'email') => {
    const response = await api.post('/scan', { content, type });
    return response.data;
};

export const getHistory = async (limit = 10) => {
    const response = await api.get('/history', { params: { limit } });
    return response.data;
};

export default api;
