import axios from 'axios';

// Створюємо "налаштований" інструмент для запитів
const axiosClient = axios.create({
  // Тут буде адреса сервера, яку дасть Бекенд (поки що локальна)
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// ПЕРЕХОПЛЮВАЧ (Interceptor):
// Перед кожним відправленням запиту, перевіряємо, чи є токен, і додаємо його.
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('isAuthenticated'); // У реальності тут буде довгий JWT токен
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosClient;