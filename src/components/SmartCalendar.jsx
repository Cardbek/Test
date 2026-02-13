import React from 'react';
import { Calendar, Badge } from 'antd';
import dayjs from 'dayjs';

const SmartCalendar = ({ tasks }) => {
  const dateCellRender = (value) => {
    // Просто порівнюємо дату календаря з датою дедлайну
    const listData = tasks.filter(task => 
        dayjs(task.deadline).isSame(value, 'day')
    );

    return (
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {listData.map((item) => (
          <li key={item.id}>
            <Badge status={item.difficulty === 'Важко' ? 'error' : 'warning'} text={item.subject} />
          </li>
        ))}
      </ul>
    );
  };

  return <Calendar dateCellRender={dateCellRender} />;
};

export default SmartCalendar;