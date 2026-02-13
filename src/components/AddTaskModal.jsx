import React from 'react';
import { Modal, Form, Input, Select, DatePicker } from 'antd'; // Додали DatePicker
import dayjs from 'dayjs'; // Для роботи з датами

const AddTaskModal = ({ isVisible, onClose, onAdd }) => {
  const [form] = Form.useForm();

  const handleOk = () => {
    form.validateFields().then((values) => {
      // DatePicker повертає складний об'єкт, нам треба перетворити його в рядок "YYYY-MM-DD"
      // щоб зручно зберігати в LocalStorage
      const formattedValues = {
        ...values,
        deadline: values.deadline.format('YYYY-MM-DD') // Форматуємо дату
      };
      
      onAdd(formattedValues);
      form.resetFields();
    });
  };

  return (
    <Modal 
      title="Додати нове завдання" 
      open={isVisible} 
      onOk={handleOk} 
      onCancel={onClose}
      okText="Додати"
      cancelText="Скасувати"
    >
      <Form form={form} layout="vertical">
        <Form.Item name="subject" label="Предмет" rules={[{ required: true }]}>
          <Input placeholder="Напр. Дискретна математика" />
        </Form.Item>

        <Form.Item name="title" label="Завдання" rules={[{ required: true }]}>
          <Input placeholder="Напр. Лабораторна робота №5" />
        </Form.Item>

        {/* НОВЕ ПОЛЕ: Вибір дати */}
        <Form.Item 
            name="deadline" 
            label="Дата дедлайну" 
            rules={[{ required: true, message: 'Оберіть дату!' }]}
        >
          {/* disabledDate забороняє вибирати минулі дати */}
          <DatePicker 
            style={{ width: '100%' }} 
            format="DD.MM.YYYY"
            disabledDate={(current) => current && current < dayjs().endOf('day')}
          />
        </Form.Item>

        <Form.Item name="difficulty" label="Складність" initialValue="Середньо">
          <Select>
            <Select.Option value="Легко">🟢 Легко</Select.Option>
            <Select.Option value="Середньо">🔵 Середньо</Select.Option>
            <Select.Option value="Важко">🔴 Важко</Select.Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default AddTaskModal;