import React from 'react';
import { Tabs } from 'antd';
import { TaskProvider } from './TaskContext';
import Dashboard from './components/Dashboard';
import KanbanBoard from './components/KanbanBoard';
import TaskList from './components/TaskList';
import TaskFormModal from './components/TaskFormModal';

const App: React.FC = () => {
  return (
    <TaskProvider>
      <div style={{ padding: 24, background: '#e9ecef', minHeight: '100vh' }}>
        <div style={{ background: '#fff', padding: 24, borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <h1 style={{ textAlign: 'center', marginBottom: 24, color: '#1890ff', fontSize: 32 }}>Ứng Dụng Quản Lý Công Việc</h1>
          
          <Tabs defaultActiveKey="2" size="large" centered>
            <Tabs.TabPane tab="1. Dashboard (Thống kê)" key="1"><Dashboard /></Tabs.TabPane>
            <Tabs.TabPane tab="2. Bảng Kanban" key="2"><KanbanBoard /></Tabs.TabPane>
            <Tabs.TabPane tab="3. Danh sách (Table)" key="3"><TaskList /></Tabs.TabPane>
          </Tabs>

        </div>
      </div>
      
      {/* Khai báo Modal ở ngoài cùng để dùng chung cho mọi Tab */}
      <TaskFormModal />
    </TaskProvider>
  );
};

export default App;