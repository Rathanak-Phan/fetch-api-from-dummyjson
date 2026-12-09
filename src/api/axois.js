import axios from "axios";

const api = axios.create({
    baseURL: 'https://dummyjson.com',
    headers: {
        'Content-Type': 'Application/json'
    },

    timeout: 10000
});

export default api;