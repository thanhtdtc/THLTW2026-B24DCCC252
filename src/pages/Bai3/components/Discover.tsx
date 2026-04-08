import React, { useContext, useState } from 'react';
import { Card, Row, Col, Select, Button, Rate, message, Space } from 'antd';
import { TravelContext } from '../context/TravelContext';
import { getPrice } from '../data/mockData';

const { Meta } = Card;

const Discover: React.FC = () => {
  const context = useContext(TravelContext);
  const [filter, setFilter] = useState<string>('all');
  const [sort, setSort] = useState<string>('default');

  if (!context) return null;
  const { destinations, addToItinerary } = context;

  // Lọc
  let processedData = filter === 'all' ? [...destinations] : destinations.filter(d => d.type === filter);
  
  // Sắp xếp
  if (sort === 'priceAsc') processedData.sort((a, b) => getPrice(a) - getPrice(b));
  if (sort === 'priceDesc') processedData.sort((a, b) => getPrice(b) - getPrice(a));
  if (sort === 'rating') processedData.sort((a, b) => b.rating - a.rating);

  const handleAdd = (dest: any) => {
    addToItinerary(dest, 1); // Mặc định thêm vào Ngày 1
    message.success(`Đã thêm ${dest.name} vào Ngày 1!`);
  };

  return (
    <div>
      <Space style={{ marginBottom: 20 }}>
        <span>Loại hình:</span>
        <Select defaultValue="all" style={{ width: 120 }} onChange={setFilter}>
          <Select.Option value="all">Tất cả</Select.Option>
          <Select.Option value="biển">Biển</Select.Option>
          <Select.Option value="núi">Núi</Select.Option>
          <Select.Option value="thành phố">Thành phố</Select.Option>
        </Select>
        <span style={{ marginLeft: 20 }}>Sắp xếp:</span>
        <Select defaultValue="default" style={{ width: 160 }} onChange={setSort}>
          <Select.Option value="default">Mặc định</Select.Option>
          <Select.Option value="priceAsc">Giá tăng dần</Select.Option>
          <Select.Option value="priceDesc">Giá giảm dần</Select.Option>
          <Select.Option value="rating">Đánh giá cao nhất</Select.Option>
        </Select>
      </Space>

      <Row gutter={[16, 16]}>
        {processedData.map(dest => (
          <Col xs={24} sm={12} md={8} lg={6} key={dest.id}>
            <Card
              hoverable
              cover={<img alt={dest.name} src={dest.image} style={{ height: 150, objectFit: 'cover' }} />}
              actions={[<Button type="primary" onClick={() => handleAdd(dest)}>Thêm lịch trình</Button>]}
            >
              <Meta title={dest.name} description={dest.desc} />
              <div style={{ marginTop: 10 }}>
                <Rate disabled defaultValue={dest.rating} style={{ fontSize: 14 }} />
                {/* Sử dụng getPrice thay vì dest.price */}
                <h4 style={{ color: '#d4380d', marginTop: 5 }}>{getPrice(dest).toLocaleString()} đ</h4>
              </div>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Discover;