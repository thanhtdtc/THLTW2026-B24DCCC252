import React, { useContext, useState } from 'react';
import { Table, Button, Space, Popconfirm, Modal, Form, Input, Select, Tag } from 'antd';
import { BlogContext } from '../BlogContext';
import { Post } from '../data';

const PostAdmin: React.FC = () => {
  const context = useContext(BlogContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [searchText, setSearchText] = useState('');
  const [form] = Form.useForm();

  if (!context) return null;
  const { posts, setPosts, tags } = context;

  const handleDelete = (id: string) => setPosts(posts.filter(p => p.id !== id));

  const handleFinish = (values: any) => {
    if (editingPost) {
      setPosts(posts.map(p => p.id === editingPost.id ? { ...p, ...values } : p));
    } else {
      setPosts([{ ...values, id: Math.random().toString(), views: 0, date: new Date().toISOString().split('T')[0] }, ...posts]);
    }
    setIsModalOpen(false);
  };

  const openModal = (post?: Post) => {
    form.resetFields();
    if (post) { setEditingPost(post); form.setFieldsValue(post); } 
    else setEditingPost(null);
    setIsModalOpen(true);
  };

  const columns = [
    { title: 'Tiêu đề', dataIndex: 'title', key: 'title' },
    { title: 'Trạng thái', dataIndex: 'status', key: 'status', filters: [{text: 'Draft', value: 'Draft'}, {text: 'Published', value: 'Published'}], onFilter: (value: any, record: Post) => record.status === value, render: (s: string) => <Tag color={s === 'Published' ? 'green' : 'orange'}>{s}</Tag> },
    { title: 'Thẻ', dataIndex: 'tags', key: 'tags', render: (t: string[]) => t.map(tag => <Tag key={tag}>{tag}</Tag>) },
    { title: 'Lượt xem', dataIndex: 'views', key: 'views' },
    { title: 'Ngày tạo', dataIndex: 'date', key: 'date' },
    { title: 'Hành động', key: 'action', render: (_: any, record: Post) => (
        <Space>
          <Button type="link" onClick={() => openModal(record)}>Sửa</Button>
          <Popconfirm title="Xóa bài viết này?" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" danger>Xóa</Button>
          </Popconfirm>
        </Space>
      )
    },
  ];

  const filteredPosts = posts.filter(p => p.title.toLowerCase().includes(searchText.toLowerCase()));

  return (
    <div>
      <Space style={{ marginBottom: 16 }}>
        <Input.Search placeholder="Tìm theo tiêu đề..." onChange={e => setSearchText(e.target.value)} />
        <Button type="primary" onClick={() => openModal()}>+ Thêm bài viết</Button>
      </Space>
      <Table columns={columns} dataSource={filteredPosts} rowKey="id" />

      <Modal title={editingPost ? "Sửa bài viết" : "Thêm bài viết"} visible={isModalOpen} onCancel={() => setIsModalOpen(false)} onOk={() => form.submit()} width={800}>
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item name="title" label="Tiêu đề" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="slug" label="Slug" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="summary" label="Tóm tắt"><Input.TextArea /></Form.Item>
          <Form.Item name="content" label="Nội dung (Markdown)" rules={[{ required: true }]}><Input.TextArea rows={6} /></Form.Item>
          <Form.Item name="image" label="URL Ảnh đại diện"><Input /></Form.Item>
          <Form.Item name="author" label="Tác giả"><Input /></Form.Item>
          <Form.Item name="tags" label="Thẻ Tags" rules={[{ required: true }]}>
            <Select mode="multiple">{tags.map(t => <Select.Option key={t.name} value={t.name}>{t.name}</Select.Option>)}</Select>
          </Form.Item>
          <Form.Item name="status" label="Trạng thái" rules={[{ required: true }]}>
            <Select><Select.Option value="Draft">Nháp (Draft)</Select.Option><Select.Option value="Published">Đã đăng (Published)</Select.Option></Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default PostAdmin;