import React, { useContext, useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, InputNumber, Popconfirm, Tag, Space } from 'antd'; // Đã xóa DatePicker
import { FitnessContext } from '../FitnessContext';
import { Workout } from '../data';

const WorkoutLog: React.FC = () => {
  const context = useContext(FitnessContext);
  if (!context) return null;
  const { workouts, setWorkouts } = context;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');

  const handleDelete = (id: string) => setWorkouts(workouts.filter(w => w.id !== id));

  const handleFinish = (values: any) => {
    // Không cần hàm .format() nữa vì Input type="date" đã tự trả về chuỗi 'YYYY-MM-DD' chuẩn
    const newRecord = { ...values, id: editingId || Math.random().toString() };
    if (editingId) {
      setWorkouts(workouts.map(w => w.id === editingId ? newRecord : w));
    } else {
      setWorkouts([...workouts, newRecord]);
    }
    setIsModalOpen(false);
  };

  const openModal = (record?: Workout) => {
    form.resetFields();
    if (record) {
      setEditingId(record.id);
      form.setFieldsValue(record); // Load dữ liệu cũ vào Form cực mượt
    } else {
      setEditingId(null);
    }
    setIsModalOpen(true);
  };

  const columns = [
    { title: 'Ngày', dataIndex: 'date' },
    { title: 'Loại bài tập', dataIndex: 'type' },
    { title: 'Thời lượng (p)', dataIndex: 'duration' },
    { title: 'Calo', dataIndex: 'calories' },
    { title: 'Ghi chú', dataIndex: 'notes', ellipsis: true },
    { title: 'Trạng thái', dataIndex: 'status', render: (s: string) => <Tag color={s === 'Hoàn thành' ? 'green' : 'red'}>{s}</Tag> },
    { title: 'Hành động', render: (_: any, record: Workout) => (
        <Space>
          <Button type="link" onClick={() => openModal(record)}>Sửa</Button>
          <Popconfirm title="Bạn có chắc chắn muốn xóa buổi tập này?" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" danger>Xóa</Button>
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <Input.Search 
          placeholder="Tìm theo loại bài tập..." 
          onChange={e => setSearchText(e.target.value)} 
          allowClear 
        />
        <Button type="primary" onClick={() => openModal()}>+ Thêm buổi tập</Button>
      </Space>
      <Table 
        columns={columns} 
        dataSource={workouts.filter(w => w.type.toLowerCase().includes(searchText.toLowerCase()))} 
        rowKey="id" 
      />

      <Modal title={editingId ? "Sửa buổi tập" : "Thêm buổi tập mới"} visible={isModalOpen} onCancel={() => setIsModalOpen(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          
          {/* SỬ DỤNG <Input type="date" /> THAY CHO <DatePicker /> */}
          <Form.Item name="date" label="Ngày tập" rules={[{ required: true, message: 'Vui lòng chọn ngày tập' }]}>
            <Input type="date" style={{ width: '100%' }} />
          </Form.Item>
          
          <Form.Item name="type" label="Loại bài tập" rules={[{ required: true, message: 'Vui lòng chọn loại bài tập' }]}>
            <Select>
              <Select.Option value="Cardio">Cardio</Select.Option>
              <Select.Option value="Strength">Strength (Tập sức mạnh)</Select.Option>
              <Select.Option value="Yoga">Yoga</Select.Option>
              <Select.Option value="HIIT">HIIT</Select.Option>
              <Select.Option value="Other">Khác</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="duration" label="Thời lượng (phút)" rules={[{ required: true, message: 'Vui lòng nhập thời lượng' }]}><InputNumber style={{ width: '100%' }} min={1} /></Form.Item>
          <Form.Item name="calories" label="Calo đốt (kcal)" rules={[{ required: true, message: 'Vui lòng nhập số calo' }]}><InputNumber style={{ width: '100%' }} min={0} /></Form.Item>
          <Form.Item name="notes" label="Ghi chú"><Input.TextArea rows={2} /></Form.Item>
          <Form.Item name="status" label="Trạng thái" rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}>
            <Select><Select.Option value="Hoàn thành">Hoàn thành</Select.Option><Select.Option value="Bỏ lỡ">Bỏ lỡ</Select.Option></Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};
export default WorkoutLog;