import React, { useState, useEffect } from 'react';
import { Tabs, FloatButton, message, theme, Button, Select, Spin } from 'antd';
import { UnorderedListOutlined, CalendarOutlined, PlusOutlined, LogoutOutlined, SortAscendingOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import { supabase } from '../supabaseClient'; // Імпортуємо клієнт

import TaskCard from '../components/TaskCard';
import SmartCalendar from '../components/SmartCalendar';
import AddTaskModal from '../components/AddTaskModal';
import ThemeToggle from '../components/ThemeToggle';

const { Option } = Select;

const Dashboard = () => {
  const { token } = theme.useToken();
  const navigate = useNavigate();

  const currentUser = localStorage.getItem('currentUser') || 'GUEST';
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState('dateAsc');

  // === 1. ЗАВАНТАЖЕННЯ ЗАВДАНЬ З SUPABASE ===
  const fetchTasks = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_username', currentUser); // Фільтруємо завдання по поточному юзеру

    if (error) {
      message.error('Помилка завантаження: ' + error.message);
    } else {
      setTasks(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTasks();
  }, [currentUser]);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('isAdmin');
    message.success('Ви вийшли з системи');
    navigate('/login');
  };

  // === 2. ДОДАВАННЯ ЗАВДАННЯ В SUPABASE ===
  const addTask = async (values) => {
    const newTask = {
      user_username: currentUser,
      subject: values.subject,
      title: values.title,
      deadline: values.deadline,
      difficulty: values.difficulty,
    };

    const { error } = await supabase.from('tasks').insert([newTask]);

    if (error) {
      message.error('Не вдалося додати: ' + error.message);
    } else {
      message.success('Завдання збережено в хмарі!');
      fetchTasks(); // Оновлюємо список
      setIsModalOpen(false);
    }
  };

  // === 3. ВИДАЛЕННЯ ЗАВДАННЯ З SUPABASE ===
  const deleteTask = async (id) => {
    const { error } = await supabase.from('tasks').delete().eq('id', id);

    if (error) {
      message.error('Помилка видалення');
    } else {
      setTasks(tasks.filter(t => t.id !== id));
      message.info('Завдання видалено');
    }
  };

  const getSortedTasks = () => {
    const sorted = [...tasks];
    const weight = { 'Важко': 3, 'Середньо': 2, 'Легко': 1 };

    switch (sortBy) {
      case 'dateAsc': return sorted.sort((a, b) => dayjs(a.deadline).valueOf() - dayjs(b.deadline).valueOf());
      case 'dateDesc': return sorted.sort((a, b) => dayjs(b.deadline).valueOf() - dayjs(a.deadline).valueOf());
      case 'difficultyDesc': return sorted.sort((a, b) => weight[b.difficulty] - weight[a.difficulty]);
      case 'difficultyAsc': return sorted.sort((a, b) => weight[a.difficulty] - weight[b.difficulty]);
      case 'newest': return sorted.sort((a, b) => b.id - a.id);
      default: return sorted;
    }
  };

  const sortedTasks = getSortedTasks();

  const TasksList = () => (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20, alignItems: 'center', gap: 10 }}>
        <SortAscendingOutlined style={{ fontSize: 20, color: token.colorTextSecondary }} />
        <Select value={sortBy} style={{ width: 220 }} onChange={setSortBy}>
          <Option value="dateAsc">🔥 Спочатку термінові</Option>
          <Option value="dateDesc">📅 Спочатку далекі</Option>
          <Option value="difficultyDesc">💪 Спочатку важкі</Option>
          <Option value="difficultyAsc">🧘 Спочатку легкі</Option>
          <Option value="newest">🆕 Спочатку нові</Option>
        </Select>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 50 }}><Spin size="large" /></div>
      ) : (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
          {sortedTasks.length === 0 ? (
            <h2 style={{ color: token.colorText, marginTop: 50 }}>🎉 Всі дедлайни закриті!</h2>
          ) : (
            sortedTasks.map((task) => (
              <TaskCard key={task.id} {...task} onDelete={deleteTask} />
            ))
          )}
        </div>
      )}
    </div>
  );

  const items = [
    { key: '1', label: <span><UnorderedListOutlined /> Список завдань</span>, children: <TasksList /> },
    { key: '2', label: <span><CalendarOutlined /> Календар</span>, children: <SmartCalendar tasks={tasks} /> },
  ];

  return (
    <div style={{ padding: '20px', minHeight: '100vh', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <h1 style={{ margin: 0, color: token.colorTextHeading }}>🎓 Smart Deadline</h1>
          <span style={{ color: token.colorTextSecondary }}>Користувач: <b>{currentUser}</b></span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
           <ThemeToggle />
           <Button icon={<LogoutOutlined />} onClick={handleLogout} danger>Вийти</Button>
        </div>
      </div>
      
      <Tabs defaultActiveKey="1" items={items} type="card" size="large" centered />

      <FloatButton icon={<PlusOutlined />} type="primary" style={{ right: 24, width: 60, height: 60 }} onClick={() => setIsModalOpen(true)} />

      <AddTaskModal isVisible={isModalOpen} onClose={() => setIsModalOpen(false)} onAdd={addTask} />
    </div>
  );
}

export default Dashboard;