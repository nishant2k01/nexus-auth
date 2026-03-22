import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    withCredentials: true // send cookies with cross-site requests
});

export default api;
