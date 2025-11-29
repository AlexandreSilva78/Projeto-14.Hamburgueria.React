import axios from 'axios';

export const api = axios.create({
    baseURL: 'http://localhost:3001'
});//@SannyBurguer:token

api.interceptors.request.use((config) => {
    const userDate = localStorage.getItem('sannyburguer:userData');

    const token = userDate && JSON.parse(userDate).token;

    config.headers.authorization = `Bearer ${token}`;
    return config;
});
