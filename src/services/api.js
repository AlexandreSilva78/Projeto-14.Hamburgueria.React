import axios from 'axios';

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});//@SannyBurguer:token

api.interceptors.request.use((config) => {
    const userData = localStorage.getItem('sannyburguer:userData');

    if (userData) {
        const { token } = JSON.parse(userData);

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }

    return config;
});
