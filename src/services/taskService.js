import axiosClient from '../api/axiosClient';

// Це "меню" функцій, які ти очікуєш від Бекенда
const taskService = {
  // Отримати всі завдання
  getAll: () => axiosClient.get('/tasks'),

  // Створити завдання
  create: (data) => axiosClient.post('/tasks', data),

  // Видалити завдання
  delete: (id) => axiosClient.delete(`/tasks/${id}`),

  // Оновити (наприклад, змінити статус)
  update: (id, data) => axiosClient.put(`/tasks/${id}`, data),
};

export default taskService;