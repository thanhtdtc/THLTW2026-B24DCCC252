import React, { useState } from 'react';
import { Table, Button, Space, Modal, Form, Input, InputNumber, Select, Popconfirm, message, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';


interface Room {
  id: string; 
  name: string; 
  seats: number; 
  type: 'Lý thuyết' | 'Thực hành' | 'Hội trường'; 
  manager: string; 
}

// Dữ liệu mẫu
const initialRooms: Room[] = [
  { id: 'P101', name: 'Phòng học 101', seats: 40, type: 'Lý thuyết', manager: 'Nguyễn Văn A' },
  { id: 'P102', name: 'Phòng Lab 102', seats: 25, type: 'Thực hành', manager: 'Trần Thị B' },
  { id: 'HT01', name: 'Hội trường lớn', seats: 150, type: 'Hội trường', manager: 'Lê Văn C' },
];

const managersList = ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Văn D'];

const ClassroomManagement: React.FC = () => {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [searchText, setSearchText] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [form] = Form.useForm();
  const filteredRooms = rooms.filter(room => 
    room.id.toLowerCase().includes(searchText.toLowerCase()) ||
    room.name.toLowerCase().includes(searchText.toLowerCase())
  );
  const handleDelete = (id: string) => {
    setRooms(rooms.filter(room => room.id !== id));
    message.success('Đã xóa phòng học thành công!');
  };
  const handleFinish = (values: any) => {
    if (editingRoom) {
   
      setRooms(rooms.map(room => room.id === editingRoom.id ? { ...room, ...values, id: editingRoom.id } : room));
      message.success('Cập nhật thành công!');
    } else {
      setRooms([...rooms, values]);
      message.success('Thêm phòng học thành công!');
    }
    setIsModalOpen(false);
  };
  const openModal = (room?: Room) => {
    form.resetFields();
    if (room) {
      setEditingRoom(room);
      form.setFieldsValue(room);
    } else {
      setEditingRoom(null);
    }
    setIsModalOpen(true);
  };
  const columns: ColumnsType<Room> = [
    { title: 'Mã phòng', dataIndex: 'id', key: 'id' },
    { title: 'Tên phòng', dataIndex: 'name', key: 'name' },
    { 
      title: 'Số chỗ ngồi', 
      dataIndex: 'seats', 
      key: 'seats',
      sorter: (a, b) => a.seats - b.seats 
    },
    { 
      title: 'Loại phòng', 
      dataIndex: 'type', 
      key: 'type',
      filters: [
        { text: 'Lý thuyết', value: 'Lý thuyết' },
        { text: 'Thực hành', value: 'Thực hành' },
        { text: 'Hội trường', value: 'Hội trường' },
      ],
      onFilter: (value, record) => record.type === value 
    },
    { 
      title: 'Người phụ trách', 
      dataIndex: 'manager', 
      key: 'manager',
      filters: managersList.map(m => ({ text: m, value: m })),
      onFilter: (value, record) => record.manager === value 
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => {
        const canDelete = record.seats < 30; 
        return (
          <Space size="middle">
            <Button type="link" onClick={() => openModal(record)}>Sửa</Button>
            
            {canDelete ? (
              <Popconfirm title="Bạn có chắc chắn muốn xóa phòng này?" onConfirm={() => handleDelete(record.id)}>
                <Button type="link" danger>Xóa</Button>
              </Popconfirm>
            ) : (
              <Tooltip title="Chỉ được phép xóa phòng dưới 30 chỗ ngồi">
                <Button type="link" danger disabled>Xóa</Button>
              </Tooltip>
            )}
          </Space>
        );
      },
    },
  ];

  return (
    <div style={{ padding: 24, background: '#fff', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2>Quản lý phòng học</h2>
        <Space>
          <Input.Search 
            placeholder="Tìm theo mã, tên phòng..." 
            onSearch={setSearchText} 
            onChange={e => setSearchText(e.target.value)}
            style={{ width: 250 }} 
          />
          <Button type="primary" onClick={() => openModal()}>+ Thêm phòng học</Button>
        </Space>
      </div>

      {}
      <Table columns={columns} dataSource={filteredRooms} rowKey="id" />
      {}
      <Modal 
        title={editingRoom ? "Chỉnh sửa phòng học" : "Thêm phòng học mới"} 
        visible={isModalOpen} 
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item 
            name="id" 
            label="Mã phòng" 
            rules={[
              { required: true, message: 'Vui lòng nhập mã phòng' },
              { max: 10, message: 'Mã phòng tối đa 10 ký tự' },
              () => ({
                validator(_, value) {
                  if (!value || editingRoom || !rooms.some(r => r.id === value)) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Mã phòng đã tồn tại!'));
                },
              }),
            ]}
          >
            <Input disabled={!!editingRoom} /> 
          </Form.Item>

          <Form.Item 
            name="name" 
            label="Tên phòng" 
            rules={[
              { required: true, message: 'Vui lòng nhập tên phòng' },
              { max: 50, message: 'Tên phòng tối đa 50 ký tự' },
              // Validate không trùng tên phòng
              () => ({
                validator(_, value) {
                  if (!value || !rooms.some(r => r.name === value && r.id !== editingRoom?.id)) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Tên phòng đã tồn tại!'));
                },
              }),
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item 
            name="seats" 
            label="Số chỗ ngồi" 
            rules={[
              { required: true, message: 'Vui lòng nhập số chỗ ngồi' },
              { type: 'number', min: 10, max: 200, message: 'Số chỗ ngồi từ 10 đến 200' }
            ]}
          >
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="type" label="Loại phòng" rules={[{ required: true, message: 'Vui lòng chọn loại phòng' }]}>
            <Select>
              <Select.Option value="Lý thuyết">Lý thuyết</Select.Option>
              <Select.Option value="Thực hành">Thực hành</Select.Option>
              <Select.Option value="Hội trường">Hội trường</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item name="manager" label="Người phụ trách" rules={[{ required: true, message: 'Vui lòng chọn người phụ trách' }]}>
            <Select>
              {managersList.map(m => <Select.Option key={m} value={m}>{m}</Select.Option>)}
            </Select>
          </Form.Item>

          <Form.Item style={{ textAlign: 'right', marginBottom: 0 }}>
            <Space>
              <Button onClick={() => setIsModalOpen(false)}>Hủy</Button>
              <Button type="primary" htmlType="submit">Lưu dữ liệu</Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ClassroomManagement;