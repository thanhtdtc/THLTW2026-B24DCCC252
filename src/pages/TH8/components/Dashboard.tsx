import React, { useContext } from 'react';
import { Row, Col, Card, Statistic, Timeline } from 'antd';
import Chart from 'react-apexcharts';
import { FitnessContext } from '../FitnessContext';

const Dashboard: React.FC = () => {
  const context = useContext(FitnessContext);
  if (!context) return null;
  const { workouts, metrics, goals } = context;

  // Tính toán chỉ số
  const totalWorkouts = workouts.filter(w => w.status === 'Hoàn thành').length;
  const totalCalories = workouts.filter(w => w.status === 'Hoàn thành').reduce((sum, w) => sum + w.calories, 0);
  const completedGoals = goals.filter(g => g.status === 'Đã đạt').length;
  const goalCompletionRate = goals.length > 0 ? Math.round((completedGoals / goals.length) * 100) : 0;

  // Cấu hình Biểu đồ Cột (Số buổi tập)
  const barOptions = { chart: { id: 'bar-chart', toolbar: { show: false } }, xaxis: { categories: ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'] } };
  const barSeries = [{ name: 'Buổi tập', data: [3, 4, 2, 5] }]; // Dữ liệu giả lập theo tuần

  // Cấu hình Biểu đồ Đường (Cân nặng)
  const lineOptions = { chart: { id: 'line-chart', toolbar: { show: false } }, stroke: { curve: 'smooth' as const }, xaxis: { categories: metrics.map(m => m.date) } };
  const lineSeries = [{ name: 'Cân nặng (kg)', data: metrics.map(m => m.weight) }];

  return (
    <div>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col span={6}><Card><Statistic title="Tổng buổi tập (Tháng)" value={totalWorkouts} valueStyle={{ color: '#3f8600' }} /></Card></Col>
        <Col span={6}><Card><Statistic title="Tổng Calo đốt (kcal)" value={totalCalories} valueStyle={{ color: '#cf1322' }} /></Card></Col>
        <Col span={6}><Card><Statistic title="Số ngày tập liên tiếp" value={2} suffix="ngày" /></Card></Col>
        <Col span={6}><Card><Statistic title="Mục tiêu hoàn thành" value={goalCompletionRate} suffix="%" /></Card></Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col span={12}>
          <Card title="Số buổi tập theo tuần"><Chart options={barOptions} series={barSeries} type="bar" height={300} /></Card>
        </Col>
        <Col span={12}>
          <Card title="Biến động cân nặng"><Chart options={lineOptions} series={lineSeries} type="line" height={300} /></Card>
        </Col>
      </Row>

      <Card title="5 buổi tập gần nhất" style={{ marginTop: 24 }}>
        <Timeline>
          {workouts.slice(-5).reverse().map(w => (
            <Timeline.Item key={w.id} color={w.status === 'Hoàn thành' ? 'green' : 'red'}>
              <strong>{w.date}</strong> - {w.type} ({w.duration} phút) - {w.calories} kcal
            </Timeline.Item>
          ))}
        </Timeline>
      </Card>
    </div>
  );
};
export default Dashboard;