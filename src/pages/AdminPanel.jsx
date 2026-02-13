import React, { useState, useEffect } from 'react';
import { Table, Card, Button, Tag, message, Modal, List, Spin } from 'antd';
import { LogoutOutlined, DeleteOutlined, EyeOutlined, ReloadOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import dayjs from 'dayjs';

const AdminPanel = () => {
  const navigate = useNavigate();
  const [usersData, setUsersData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUserTasks, setSelectedUserTasks] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 1. ФУНКЦІЯ ЗАВАНТАЖЕННЯ ДАНИХ З ХМАРИ
  const loadAllData = async () => {
    setLoading(true);
    try {
      // Отримуємо всіх користувачів
      const { data: profiles, error: profError } = await supabase
        .from('profiles')
        .select('*');

      // Отримуємо абсолютно всі завдання всіх користувачів
      const { data: allTasks, error: taskError } = await supabase
        .from('tasks')
        .select('*');

      if (profError || taskError) throw profError || taskError;

      // Комбінуємо дані: додаємо кожному юзеру масив його задач
      const fullData = profiles.map(user => ({
        ...user,
        key: user.id,
        tasks: allTasks.filter(t => t.user_username === user.username),
        taskCount: allTasks.filter(t => t.user_username === user.username).length
      }));

      setUsersData(fullData);
    } catch (err) {
      message.error('Помилка оновлення даних: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('isAdmin');
    navigate('/login');
  };

  // 2. ВИДАЛЕННЯ КОРИСТУВАЧА З БАЗИ
  const handleDeleteUser = async (username) => {
    const { error } = await supabase
      .from('profiles')
      .delete()
      .eq('username', username);

    if (error) {
      message.error('Не вдалося видалити користувача');
    } else {
      message.success(`Користувач ${username} видалений з бази`);
      loadAllData(); // Перезавантажуємо список
    }
  };

  const showUserTasks = (tasks) => {
    setSelectedUserTasks(tasks);
    setIsModalOpen(true);
  };

  const columns = [
    { title: 'Логін', dataIndex: 'username', key: 'username', render: (text) => <b>{text}</b> },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { 
      title: 'Пароль', 
      dataIndex: 'password', 
      key: 'password',
      render: (text) => <Tag color="red">{text}</Tag> 
    },
    { 
      title: 'Завдань', 
      dataIndex: 'taskCount', 
      key: 'taskCount',
      render: (count) => <Tag color="blue">{count}</Tag>
    },
    {
      title: 'Дії',
      key: 'actions',
      render: (_, record) => (
        <div style={{ display: 'flex', gap: '10px' }}>
          <Button icon={<EyeOutlined />} onClick={() => showUserTasks(record.tasks)}>Деталі</Button>
          <Button danger icon={<DeleteOutlined />} onClick={() => handleDeleteUser(record.username)} />
        </div>
      ),
    },
  ];

  return (
    <div style={{ padding: '20px', minHeight: '100vh', background: '#001529' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h1 style={{ color: '#fff', margin: 0 }}>🕵️‍♂️ Адмін-Панель (Cloud Mode)</h1>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Button icon={<ReloadOutlined />} onClick={loadAllData} loading={loading}>Оновити</Button>
            <Button type="primary" danger icon={<LogoutOutlined />} onClick={handleLogout}>Вийти</Button>
          </div>
        </div>

        <Card title="Всі користувачі в Supabase">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '20px' }}><Spin /></div>
          ) : (
            <Table dataSource={usersData} columns={columns} pagination={{ pageSize: 5 }} />
          )}
        </Card>

        <Modal title="Завдання користувача" open={isModalOpen} onCancel={() => setIsModalOpen(false)} footer={null}>
            {selectedUserTasks && selectedUserTasks.length > 0 ? (
                <List
                    dataSource={selectedUserTasks}
                    renderItem={(item) => (
                        <List.Item>
                            <List.Item.Meta
                                title={<span>{item.subject}: {item.title}</span>}
                                description={`Дедлайн: ${item.deadline}`}
                            />
                        </List.Item>
                    )}
                />
            ) : <p>Завдань немає.</p>}
        </Modal>
      </div>
    </div>
  );
};

export default AdminPanel;