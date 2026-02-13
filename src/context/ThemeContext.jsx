import React, { createContext, useState, useEffect, useContext } from 'react';

// Створюємо контекст (канал зв'язку)
const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Перевіряємо, що збережено в LocalStorage, або ставимо "light" за замовчуванням
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('appTheme') === 'dark';
  });

  // Функція перемикання
  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  // Коли тема змінюється, зберігаємо це в пам'ять і змінюємо колір body (фону сторінки)
  useEffect(() => {
    localStorage.setItem('appTheme', isDarkMode ? 'dark' : 'light');
    
    // Ant Design міняє компоненти, але фон body треба міняти вручну
    if (isDarkMode) {
      document.body.style.backgroundColor = '#141414'; // Темний сірий (стандарт AntD)
      document.body.style.color = '#ffffff';
    } else {
      document.body.style.backgroundColor = '#f0f2f5'; // Світлий сірий
      document.body.style.color = '#000000';
    }
  }, [isDarkMode]);

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Хук для зручного використання в інших файлах
export const useTheme = () => useContext(ThemeContext);