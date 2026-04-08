
import React from 'react';
import { Card, Statistic, Row, Col } from 'antd';

export default function Dashboard() {
  return (
    <Row gutter={16}>
      <Col span={6}><Card><Statistic title="Sản phẩm" value={8} /></Card></Col>
      <Col span={6}><Card><Statistic title="Đơn hàng" value={1} /></Card></Col>
    </Row>
  );
}
