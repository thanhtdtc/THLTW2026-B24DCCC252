import React, { useContext } from 'react';
import { Row, Col, Card, Statistic } from 'antd';
import { TaskContext } from '../TaskContext';

const Dashboard: React.FC = () => {
  const context = useContext(TaskContext);
  if (!context) return null;
  const { tasks } = context;

  const total = tasks.length;
  const completed = tasks.filter(t => t.status === 'Hoàn thành').length;
  
  const today = new Date().toISOString().split('T')[0];
  const overdue = tasks.filter(t => t.status !== 'Hoàn thành' && t.deadline < today).length;

  return (
    <Row gutter={[24, 24]} style={{ marginTop: 20 }}>
      <Col xs={24} md={8}>
        <Card style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <Statistic title="Tổng số công việc" value={total} valueStyle={{ fontSize: 32, fontWeight: 'bold' }} />
        </Card>
      </Col>
      <Col xs={24} md={8}>
        <Card style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <Statistic title="Đã hoàn thành" value={completed} valueStyle={{ color: '#3f8600', fontSize: 32, fontWeight: 'bold' }} />
        </Card>
      </Col>
      <Col xs={24} md={8}>
        <Card style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <Statistic title="Quá hạn (Overdue)" value={overdue} valueStyle={{ color: '#cf1322', fontSize: 32, fontWeight: 'bold' }} />
        </Card>
      </Col>
    </Row>
  );
};
export default Dashboard;