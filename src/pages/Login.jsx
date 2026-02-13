import React from 'react';
import { Form, Input, Button, Card, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../supabaseClient'; // Імпортуємо клієнт Supabase

const Login = () => {
  const navigate = useNavigate();

  const onFinish = async (values) => {
    // === 1. ПЕРЕВІРКА НА АДМІНА (залишаємо як було) ===
    if (values.username === 'Adminka' && values.password === 'admin123') {
        message.success('Вітаю, Шеф! 😎');
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('isAdmin', 'true');
        localStorage.setItem('currentUser', 'ADMIN');
        navigate('/admin');
        return;
    }

    // === 2. ПЕРЕВІРКА ЧЕРЕЗ SUPABASE ===
    try {
      // Шукаємо користувача в таблиці profiles за логіном ТА паролем
      const { data: user, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('username', values.username)
        .eq('password', values.password) // В реальних проектах паролі хешують, але для навчання ок
        .single(); // Очікуємо одного користувача

      if (error || !user) {
        message.error('Невірний логін або пароль!');
        return;
      }

      // Якщо знайшли — впускаємо
      message.success(`Вітаємо, ${user.username}!`);
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('currentUser', user.username);
      localStorage.removeItem('isAdmin'); // Про всяк випадок чистимо адміна
      
      navigate('/');
    } catch (err) {
      message.error('Помилка з’єднання з базою даних');
      console.error(err);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f0f2f5' }}>
      <Card style={{ width: 350, boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
        <Typography.Title level={3} style={{ textAlign: 'center' }}>Вхід</Typography.Title>
        <Form name="login" onFinish={onFinish}>
          <Form.Item name="username" rules={[{ required: true, message: 'Введіть логін!' }]}>
            <Input prefix={<UserOutlined />} placeholder="Логін" size="large" />
          </Form.Item>

          <Form.Item name="password" rules={[{ required: true, message: 'Введіть пароль!' }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="Пароль" size="large" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large">
              Увійти
            </Button>
          </Form.Item>
        </Form>
        <div style={{ textAlign: 'center', marginTop: 10 }}>
          Немає акаунту? <Link to="/register">Зареєструватись</Link>
        </div>
      </Card>
    </div>
  );
};

export default Login;