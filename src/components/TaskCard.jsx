import React from 'react';
import { Card, Tag, Button, Popconfirm } from 'antd';
import { ClockCircleOutlined, WarningOutlined, CheckOutlined } from '@ant-design/icons';
import dayjs from 'dayjs'; // Імпортуємо dayjs

const TaskCard = ({ id, subject, title, deadline, difficulty, onDelete }) => {
  
  // 1. Рахуємо, скільки днів залишилось від СЬОГОДНІ до ДЕДЛАЙНУ
  const today = dayjs();
  const deadlineDate = dayjs(deadline);
  const daysLeft = deadlineDate.diff(today, 'day'); // Різниця в днях

  // Критично, якщо менше 3 днів (але не менше 0, щоб не лякати, якщо дедлайн сьогодні)
  const isCritical = daysLeft <= 3 && daysLeft >= 0;
  const isOverdue = daysLeft < 0; // Прострочено

  // Формуємо текст для відображення
  let daysText = `Залишилось днів: ${daysLeft}`;
  if (daysLeft === 0) daysText = "Дедлайн сьогодні! 🔥";
  if (isOverdue) daysText = `Прострочено на ${Math.abs(daysLeft)} дн.`;

  return (
    <Card 
      title={subject} 
      extra={<Tag color={isCritical || isOverdue ? "red" : "blue"}>{difficulty}</Tag>}
      style={{ 
        width: 300, 
        border: (isCritical || isOverdue) ? '2px solid red' : '1px solid #d9d9d9',
        display: 'flex', flexDirection: 'column',
        opacity: isOverdue ? 0.6 : 1 // Трохи тьмяні, якщо прострочені
      }}
      bodyStyle={{ flex: 1, display: 'flex', flexDirection: 'column' }}
    >
      <div>
        <h3>{title}</h3>
        <p style={{color: '#888', fontSize: '12px', margin: 0}}>Дедлайн: {deadline}</p>
        
        <div style={{ display: 'flex', alignItems: 'center', margin: '10px 0' }}>
          <ClockCircleOutlined style={{ marginRight: 5 }} />
          <span style={{ fontWeight: 'bold', color: isCritical ? 'red' : 'inherit' }}>
             {daysText}
          </span>
        </div>

        {isCritical && !isOverdue && (
          <p style={{ color: 'red', marginBottom: 10 }}>
            <WarningOutlined /> <b>Увага! Поспіши!</b>
          </p>
        )}
      </div>

      <div style={{ marginTop: 'auto', display: 'flex', gap: '10px' }}>
        <Popconfirm
            title="Завдання виконано?"
            onConfirm={() => onDelete(id)}
            okText="Так"
            cancelText="Ні"
        >
            <Button type="primary" icon={<CheckOutlined />} style={{ backgroundColor: '#52c41a', flex: 1 }}>
                Виконано
            </Button>
        </Popconfirm>
      </div>
    </Card>
  );
};

export default TaskCard;