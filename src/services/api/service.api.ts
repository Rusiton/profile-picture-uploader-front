import type { ApiError } from '@/types/types.api';
import axios, { AxiosError, type AxiosInstance } from 'axios';
import apiConfig from '@/config/api';

const API_BASE_URL: string = apiConfig.route;

const api: AxiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

api.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem('accessToken');

        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`
        };

        return config;
    },
    (error) => {
        return Promise.reject(error);
    },
);

api.interceptors.request.use(
    (response) => response,
    (error: AxiosError<ApiError>) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('accessToken');
            window.location.href = '/login';
        };

        return Promise.reject(error);
    },
);

export default api;