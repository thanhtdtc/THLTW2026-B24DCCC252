import React, { useContext, useState } from 'react';
import { Table, Button, Popconfirm, Modal, Form, Input, Space } from 'antd';
import { BlogContext } from '../BlogContext';
import { Tag } from '../data';

const TagAdmin: React.FC = () => {
  const context = useContext(BlogContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTag, setEditingTag] = useState<Tag | null>(null);
  const [form] = Form.useForm();

  if (!context) return null;
  const { tags, setTags, posts } = context;

  const handleDelete = (id: string) => setTags(tags.filter(t => t.id !== id));

  const handleFinish = (values: any) => {
    if (editingTag) setTags(tags.map(t => t.id === editingTag.id ? { ...t, ...values } : t));
    else setTags([...tags, { id: Math.random().toString(), ...values }]);
    setIsModalOpen(false);
  };

  const columns = [
    { title: 'Tên thẻ (Tag)', dataIndex: 'name', key: 'name' },
    { title: 'Số bài viết đang dùng', key: 'count', render: (_: any, record: Tag) => {
        return posts.filter(p => p.tags.includes(record.name)).length;
      }
    },
    { title: 'Hành động', key: 'action', render: (_: any, record: Tag) => (
        <Space>
          <Button type="link" onClick={() => { setEditingTag(record); form.setFieldsValue(record); setIsModalOpen(true); }}>Sửa</Button>
          <Popconfirm title="Xóa thẻ này?" onConfirm={() => handleDelete(record.id)}><Button type="link" danger>Xóa</Button></Popconfirm>
        </Space>
      )
    },
  ];

  return (
    <div>
      <Button type="primary" onClick={() => { setEditingTag(null); form.resetFields(); setIsModalOpen(true); }} style={{ marginBottom: 16 }}>+ Thêm thẻ mới</Button>
      <Table columns={columns} dataSource={tags} rowKey="id" pagination={false} />

      <Modal title={editingTag ? "Sửa thẻ" : "Thêm thẻ"} visible={isModalOpen} onCancel={() => setIsModalOpen(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item name="name" label="Tên thẻ" rules={[{ required: true }]}><Input /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default TagAdmin;