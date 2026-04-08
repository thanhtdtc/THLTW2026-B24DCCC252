import React, { useContext } from 'react';
import { Alert, InputNumber, Row, Col, Statistic, Card } from 'antd';
import Chart from 'react-apexcharts';
import { TravelContext } from '../context/TravelContext';

const Budget: React.FC = () => {
  const context = useContext(TravelContext);
  if (!context) return null;
  const { itinerary, budget, setBudget } = context;

  // Tính toán số liệu
  const totalFood = itinerary.reduce((sum, item) => sum + item.costFood, 0);
  const totalLodging = itinerary.reduce((sum, item) => sum + item.costLodging, 0);
  const totalTravel = itinerary.reduce((sum, item) => sum + item.costTravel, 0);
  const totalCost = totalFood + totalLodging + totalTravel;

  const isOverBudget = totalCost > budget;

  // Cấu hình Biểu đồ 1: Phân bổ ngân sách (Pie Chart)
  const pieChartOptions = {
    labels: ['Ăn uống', 'Lưu trú', 'Di chuyển'],
    colors: ['#00E396', '#008FFB', '#FEB019'],
    legend: { position: 'bottom' as const }
  };

  // Cấu hình Biểu đồ 2: Cảnh báo ngân sách (Bar Chart)
  const barChartOptions = {
    chart: { type: 'bar' as const, toolbar: { show: false } },
    plotOptions: { bar: { horizontal: true, borderRadius: 4 } },
    xaxis: { categories: ['Ngân sách vs Chi tiêu'] },
    colors: ['#008FFB', isOverBudget ? '#FF4560' : '#00E396'],
    dataLabels: { enabled: false }
  };

  const barChartSeries = [
    { name: 'Ngân sách đề ra', data: [budget] },
    { name: 'Tổng chi tiêu', data: [totalCost] }
  ];

  return (
    <div>
      {/* KHU VỰC 1: ALERT VÀ NHẬP NGÂN SÁCH */}
      <Row gutter={24} style={{ marginBottom: 20 }}>
        <Col span={8}>
          <Card>
            <strong>Ngân sách của bạn (VNĐ):</strong>
            <InputNumber 
              style={{ width: '100%', marginTop: 10 }} 
              value={budget} 
              onChange={(val) => setBudget(val || 0)} 
              step={500000} 
            />
          </Card>
        </Col>
        <Col span={16}>
          {isOverBudget ? (
            <Alert 
              message="CẢNH BÁO VƯỢT NGÂN SÁCH!" 
              description={`Bạn đã chi tiêu lố mất ${(totalCost - budget).toLocaleString()} đ so với dự kiến ban đầu.`} 
              type="error" 
              showIcon 
              style={{ height: '100%' }}
            />
          ) : (
            <Alert 
              message="NGÂN SÁCH AN TOÀN" 
              description={`Bạn vẫn còn dư ${(budget - totalCost).toLocaleString()} đ để tiêu xài thoải mái.`} 
              type="success" 
              showIcon 
              style={{ height: '100%' }}
            />
          )}
        </Col>
      </Row>

      {/* KHU VỰC 2: CHART VÀ SỐ LIỆU */}
      <Row gutter={24}>
        <Col span={8}>
          <Card title="Phân bổ hạng mục (Chart)" style={{ height: '100%' }}>
            {totalCost > 0 ? (
              <Chart options={pieChartOptions} series={[totalFood, totalLodging, totalTravel]} type="pie" width="100%" height={250} />
            ) : (
              <p style={{ textAlign: 'center', color: '#999' }}>Chưa có chi phí để hiển thị biểu đồ.</p>
            )}
          </Card>
        </Col>

        <Col span={10}>
          <Card title="Tiến độ chi tiêu (Chart)" style={{ height: '100%' }}>
             <Chart options={barChartOptions} series={barChartSeries} type="bar" width="100%" height={200} />
          </Card>
        </Col>

        <Col span={6}>
          <Card title="Thống kê (Số liệu)" style={{ height: '100%' }}>
            <Statistic 
              title="Tổng chi phí" 
              value={totalCost} 
              suffix="đ" 
              valueStyle={{ color: isOverBudget ? '#cf1322' : '#3f8600', fontWeight: 'bold' }}
            />
            <div style={{ marginTop: 20 }}>
              <p>🍱 Ăn uống: <strong>{totalFood.toLocaleString()} đ</strong></p>
              <p>🛏️ Lưu trú: <strong>{totalLodging.toLocaleString()} đ</strong></p>
              <p>🚕 Di chuyển: <strong>{totalTravel.toLocaleString()} đ</strong></p>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Budget;