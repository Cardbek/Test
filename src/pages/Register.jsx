import React from 'react';
import { Form, Input, Button, Card, Typography, message } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';

const Register = () => {
  const navigate = useNavigate();

  // Твоя функція onFinish
  const onFinish = async (values) => {
    try {
      const { data: existingUser, error: checkError } = await supabase
        .from('profiles')
        .select('username, email')
        .or(`username.eq.${values.username},email.eq.${values.email}`);

      if (checkError) {
        message.error('Помилка при перевірці даних: ' + checkError.message);
        return;
      }

      if (existingUser && existingUser.length > 0) {
        const isLoginTaken = existingUser.some(u => u.username === values.username);
        const isEmailTaken = existingUser.some(u => u.email === values.email);

        if (isLoginTaken) {
          message.error('Цей логін уже зайнятий! Оберіть інший.');
        } else if (isEmailTaken) {
          message.error('Користувач із такою поштою вже зареєстрований.');
        }
        return;
      }

      const { error: insertError } = await supabase
        .from('profiles')
        .insert([
          { 
            username: values.username, 
            email: values.email, 
            password: values.password 
          }
        ]);

      if (insertError) {
        message.error('Не вдалося зареєструвати: ' + insertError.message);
      } else {
        message.success('Реєстрація успішна! Ласкаво просимо.');
        navigate('/login');
      }
    } catch (err) {
      message.error('Сталася непередбачувана помилка');
      console.error(err);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f0f2f5' }}>
      <Card style={{ width: 350, boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
        <Typography.Title level={3} style={{ textAlign: 'center' }}>Реєстрація</Typography.Title>
        <Form name="register" onFinish={onFinish} layout="vertical">
          <Form.Item name="username" rules={[{ required: true, message: 'Придумайте логін!' }]}>
            <Input prefix={<UserOutlined />} placeholder="Логін" size="large" />
          </Form.Item>

          <Form.Item name="email" rules={[{ required: true, type: 'email', message: 'Введіть коректну пошту!' }]}>
            <Input prefix={<MailOutlined />} placeholder="Email" size="large" />
          </Form.Item>

          <Form.Item name="password" rules={[{ required: true, min: 3, message: 'Пароль має бути хоча б 3 символи!' }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="Пароль" size="large" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large">
              Зареєструватись
            </Button>
          </Form.Item>
          
          <div style={{ textAlign: 'center' }}>
            Вже є акаунт? <Link to="/login">Увійти</Link>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default Register;