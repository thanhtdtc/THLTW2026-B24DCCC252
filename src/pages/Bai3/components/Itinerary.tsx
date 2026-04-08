import React, { useContext } from 'react';
import { Card, Button, Typography, Select, Tag, Row, Col } from 'antd';
import { TravelContext } from '../context/TravelContext';
import { getPrice } from '../data/mockData';

const Itinerary: React.FC = () => {
  const context = useContext(TravelContext);
  if (!context) return null;
  const { itinerary, removeFromItinerary, updateItineraryDay } = context;

  // Lấy danh sách các ngày có lịch
  const days = Array.from(new Set(itinerary.map(item => item.day))).sort();

  return (
    <div>
      <Typography.Title level={4}>Chi tiết lịch trình</Typography.Title>
      {days.length === 0 && <p>Chưa có điểm đến nào. Hãy thêm từ trang Khám phá!</p>}
      
      {days.map(day => {
        const itemsInDay = itinerary.filter(i => i.day === day);
        const dayCost = itemsInDay.reduce((sum, item) => sum + getPrice(item), 0);
        const dayVisitTime = itemsInDay.reduce((sum, item) => sum + item.visitTime, 0);
        const dayTravelTime = itemsInDay.reduce((sum, item) => sum + item.travelTime, 0);

        return (
          <Card key={day} title={`Ngày ${day}`} style={{ marginBottom: 20 }} headStyle={{ background: '#fafafa' }}>
            {itemsInDay.map(item => (
              <Row key={item.uuid} align="middle" style={{ borderBottom: '1px solid #eee', paddingBottom: 10, marginBottom: 10 }}>
                <Col span={8}>
                  <strong>{item.name}</strong> <br/>
                  <Tag color="cyan">Tham quan: {item.visitTime}h</Tag>
                  <Tag color="orange">Di chuyển: {item.travelTime}h</Tag>
                </Col>
                <Col span={6}>
                  <span style={{ color: '#d4380d', fontWeight: 500 }}>{getPrice(item).toLocaleString()} đ</span>
                </Col>
                <Col span={10} style={{ textAlign: 'right' }}>
                  <span>Chuyển sang: </span>
                  <Select value={item.day} onChange={(val) => updateItineraryDay(item.uuid, val)} style={{ width: 100, marginRight: 10 }}>
                    {[1, 2, 3, 4, 5].map(d => <Select.Option key={d} value={d}>Ngày {d}</Select.Option>)}
                  </Select>
                  <Button danger size="small" onClick={() => removeFromItinerary(item.uuid)}>Xóa</Button>
                </Col>
              </Row>
            ))}
            <div style={{ marginTop: 10, textAlign: 'right', fontWeight: 'bold' }}>
              Tổng ngày {day}: {dayCost.toLocaleString()} đ | Thời gian: {dayVisitTime + dayTravelTime} tiếng
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default Itinerary;