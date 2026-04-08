import React from 'react';
import { Tabs } from 'antd';
import { TravelProvider } from './context/TravelContext';
import Discover from './components/Discover';
import Itinerary from './components/Itinerary';
import Budget from './components/Budget';
import Admin from './components/Admin';


const { TabPane } = Tabs;

const TravelApp: React.FC = () => {
  return (
    <TravelProvider>
      <div style={{ padding: 24, background: '#fff', minHeight: '100vh' }}>
        <h1 style={{ textAlign: 'center', marginBottom: 24 }}>Ứng dụng Lập kế hoạch Du lịch</h1>
        <Tabs defaultActiveKey="1" centered>
          <TabPane tab="1. Khám phá" key="1">
            <Discover />
          </TabPane>
          <TabPane tab="2. Lịch trình" key="2">
            <Itinerary />
          </TabPane>
          <TabPane tab="3. Ngân sách" key="3">
            <Budget />
          </TabPane>
          <TabPane tab="4. Quản trị (Admin)" key="4">
            <Admin />
          </TabPane>
        </Tabs>
      </div>
    </TravelProvider>
  );
};

export default TravelApp;