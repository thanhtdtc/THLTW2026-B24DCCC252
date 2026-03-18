
import React from 'react';
import { Tabs } from 'antd';
import ProductPage from './ProductPage';
import OrderPage from './OrderPage';
import Dashboard from './Dashboard';

const { TabPane } = Tabs;

export default function MainPage() {
  return (
    <Tabs defaultActiveKey="1">
      <TabPane tab="Dashboard" key="1">
        <Dashboard />
      </TabPane>
      <TabPane tab="Quản lý sản phẩm" key="2">
        <ProductPage />
      </TabPane>
      <TabPane tab="Quản lý đơn hàng" key="3">
        <OrderPage />
      </TabPane>
    </Tabs>
  );
}
