import React from 'react';
import { Tabs } from 'antd';
import { FitnessProvider } from './FitnessContext';
import Dashboard from './components/Dashboard';
import WorkoutLog from './components/WorkoutLog';
import HealthMetrics from './components/HealthMetrics';
import Goals from './components/Goals';
import ExerciseLibrary from './components/ExerciseLibrary';

const FitnessApp: React.FC = () => {
  return (
    <FitnessProvider>
      <div style={{ padding: 24, background: '#f0f2f5', minHeight: '100vh' }}>
        <div style={{ background: '#fff', padding: 24, borderRadius: 8 }}>
          <h1 style={{ textAlign: 'center', marginBottom: 24, color: '#1890ff' }}>Ứng Dụng Theo Dõi Sức Khỏe & Thể Dục</h1>
          <Tabs defaultActiveKey="1" size="large">
            <Tabs.TabPane tab="1. Dashboard" key="1"><Dashboard /></Tabs.TabPane>
            <Tabs.TabPane tab="2. Nhật ký tập luyện" key="2"><WorkoutLog /></Tabs.TabPane>
            <Tabs.TabPane tab="3. Chỉ số sức khỏe" key="3"><HealthMetrics /></Tabs.TabPane>
            <Tabs.TabPane tab="4. Quản lý Mục tiêu" key="4"><Goals /></Tabs.TabPane>
            <Tabs.TabPane tab="5. Thư viện bài tập" key="5"><ExerciseLibrary /></Tabs.TabPane>
          </Tabs>
        </div>
      </div>
    </FitnessProvider>
  );
};

export default FitnessApp;