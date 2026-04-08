
import React, { useState } from 'react';
import { Table, Tag, Input } from 'antd';

const INIT_PRODUCTS = [
  { id: 1, name: 'Laptop Dell XPS 13', category: 'Laptop', price: 25000000, quantity: 15 },
  { id: 2, name: 'iPhone 15 Pro Max', category: 'Điện thoại', price: 30000000, quantity: 8 },
];

export default function ProductPage() {
  const [products] = useState(INIT_PRODUCTS);
  const [search, setSearch] = useState('');

  const getStatus = (q) => {
    if (q === 0) return <Tag color="red">Hết hàng</Tag>;
    if (q <= 10) return <Tag color="orange">Sắp hết</Tag>;
    return <Tag color="green">Còn hàng</Tag>;
  };

  const columns = [
    { title: 'STT', render: (_, __, i) => i + 1 },
    { title: 'Tên', dataIndex: 'name' },
    { title: 'Danh mục', dataIndex: 'category' },
    { title: 'Giá', dataIndex: 'price', render: v => v.toLocaleString() },
    { title: 'Tồn kho', dataIndex: 'quantity' },
    { title: 'Trạng thái', render: (_, r) => getStatus(r.quantity) },
  ];

  return (
    <>
      <Input.Search style={{width:300, marginBottom:16}} onChange={e=>setSearch(e.target.value)} />
      <Table rowKey="id" columns={columns} dataSource={products.filter(p=>p.name.toLowerCase().includes(search.toLowerCase()))} />
    </>
  );
}
