
import React, { useState } from 'react';
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  Popconfirm,
  message,
} from 'antd';

const INIT_PRODUCTS = [
  { id: 1, name: 'Laptop Dell XPS 13', price: 25000000, quantity: 10 },
  { id: 2, name: 'iPhone 15 Pro Max', price: 30000000, quantity: 15 },
  { id: 3, name: 'Samsung Galaxy S24', price: 22000000, quantity: 20 },
  { id: 4, name: 'iPad Air M2', price: 18000000, quantity: 12 },
  { id: 5, name: 'MacBook Air M3', price: 28000000, quantity: 8 },
];

export default function ProductManager() {
  const [products, setProducts] = useState(INIT_PRODUCTS);
  const [visible, setVisible] = useState(false);
  const [search, setSearch] = useState('');
  const [form] = Form.useForm();

  const addProduct = (values) => {
    setProducts([...products, { id: Date.now(), ...values }]);
    message.success('Thêm sản phẩm thành công');
    form.resetFields();
    setVisible(false);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
    message.success('Xóa sản phẩm thành công');
  };

  const columns = [
    { title: 'STT', render: (_, __, i) => i + 1 },
    { title: 'Tên sản phẩm', dataIndex: 'name' },
    {
      title: 'Giá',
      dataIndex: 'price',
      render: v => v.toLocaleString() + ' VNĐ',
    },
    { title: 'Số lượng', dataIndex: 'quantity' },
    {
      title: 'Thao tác',
      render: (_, r) => (
        <Popconfirm title="Xóa sản phẩm?" onConfirm={() => deleteProduct(r.id)}>
          <Button type="danger">Xóa</Button>
        </Popconfirm>
      ),
    },
  ];

  const data = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 24 }}>
      <Input.Search
        placeholder="Tìm sản phẩm"
        style={{ width: 300, marginBottom: 16 }}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Button type="primary" style={{ float: 'right' }} onClick={() => setVisible(true)}>
        Thêm sản phẩm
      </Button>

      <Table rowKey="id" columns={columns} dataSource={data} />

      <Modal
        title="Thêm sản phẩm"
        visible={visible}
        onCancel={() => setVisible(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={addProduct}>
          <Form.Item
            label="Tên sản phẩm"
            name="name"
            rules={[{ required: true, message: 'Bắt buộc' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="Giá"
            name="price"
            rules={[{ required: true, type: 'number', min: 1 }]}
          >
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            label="Số lượng"
            name="quantity"
            rules={[{ required: true, type: 'number', min: 1 }]}
          >
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
