import React, { useContext, useState } from 'react';
import { Table, Button, Space, Input, Tag, Popconfirm } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { TaskContext } from '../TaskContext';
import { Task } from '../types';

const TaskList: React.FC = () => {
  const context = useContext(TaskContext);
  if (!context) return null;
  const { tasks, setTasks, openModal } = context;
  const [searchText, setSearchText] = useState('');

  const handleDelete = (id: string) => setTasks(tasks.filter(t => t.id !== id));

  const columns = [
    { title: 'Tên công việc', dataIndex: 'name', key: 'name' },
    { title: 'Hạn chót', dataIndex: 'deadline', key: 'deadline', sorter: (a: Task, b: Task) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime() },
    { 
      title: 'Mức độ ưu tiên', dataIndex: 'priority', key: 'priority', 
      render: (p: string) => <Tag color={p === 'Cao' ? 'red' : p === 'Trung bình' ? 'orange' : 'green'}>{p}</Tag>
    },
    { 
      title: 'Trạng thái', dataIndex: 'status', key: 'status', 
      filters: [{ text: 'Cần làm', value: 'Cần làm' }, { text: 'Đang làm', value: 'Đang làm' }, { text: 'Hoàn thành', value: 'Hoàn thành' }],
      onFilter: (value: any, record: Task) => record.status === value,
      render: (s: string) => <Tag color={s === 'Hoàn thành' ? 'blue' : s === 'Đang làm' ? 'geekblue' : 'default'}>{s}</Tag>
    },
    { title: 'Tags', dataIndex: 'tags', key: 'tags', render: (tags: string[]) => tags?.map(t => <Tag key={t} color="cyan">{t}</Tag>) },
    { 
      title: 'Hành động', key: 'action', 
      render: (_: any, record: Task) => (
        <Space>
          <Button type="text" icon={<EditOutlined style={{ color: '#1890ff' }}/>} onClick={() => openModal(record)} />
          <Popconfirm title="Xóa công việc này?" onConfirm={() => handleDelete(record.id)}>
            <Button type="text" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      )
    }
  ];

  const filteredTasks = tasks.filter(t => t.name.toLowerCase().includes(searchText.toLowerCase()));

  return (
    <div style={{ marginTop: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <Input.Search placeholder="Tìm kiếm công việc..." onChange={e => setSearchText(e.target.value)} style={{ width: 300 }} allowClear />
        <Button type="primary" onClick={() => openModal()}>+ Thêm công việc</Button>
      </div>
      <Table columns={columns} dataSource={filteredTasks} rowKey="id" />
    </div>
  );
};
export default TaskList;