
import React, { useState } from 'react';
import { Table, Select } from 'antd';

export default function OrderPage() {
  const [orders] = useState([]);

  const columns = [
    { title: 'Mã đơn', dataIndex: 'id' },
    { title: 'Khách hàng', dataIndex: 'customerName' },
    { title: 'Tổng tiền', dataIndex: 'totalAmount' },
    {
      title: 'Trạng thái',
      render: (_, r) => (
        <Select defaultValue={r.status}>
          <Select.Option value="Chờ xử lý">Chờ xử lý</Select.Option>
          <Select.Option value="Hoàn thành">Hoàn thành</Select.Option>
        </Select>
      )
    }
  ];

  return <Table rowKey="id" columns={columns} dataSource={orders} />;
}
