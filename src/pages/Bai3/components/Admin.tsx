import React, { useContext, useState } from 'react';
import { Table, Button, Space, Popconfirm, Modal, Form, Input, InputNumber, Select, Row, Col, Card } from 'antd';
import Chart from 'react-apexcharts';
import { TravelContext } from '../context/TravelContext';
import { Destination, getPrice } from '../data/mockData';

const Admin: React.FC = () => {
  const context = useContext(TravelContext);
  if (!context) return null;
  const { destinations, setDestinations } = context;
  
  const [isModalVisible, setIsModalVisible] = useState(false);
  // Thêm state để lưu trữ ID của điểm đến đang được sửa (nếu null nghĩa là đang Thêm mới)
  const [editingId, setEditingId] = useState<string | null>(null); 
  const [form] = Form.useForm();

  const handleDelete = (id: string) => {
    setDestinations(destinations.filter(d => d.id !== id));
  };

  // Hàm mở Modal để THÊM MỚI
  const showAddModal = () => {
    setEditingId(null); // Đặt ID về null
    form.resetFields(); // Làm sạch form
    setIsModalVisible(true);
  };

  // Hàm mở Modal để SỬA
  const showEditModal = (record: Destination) => {
    setEditingId(record.id); // Lưu lại ID đang sửa
    form.setFieldsValue(record); // Đổ dữ liệu của dòng hiện tại vào form
    setIsModalVisible(true);
  };

  // Hàm xử lý chung khi ấn OK trên Modal
  const handleSubmit = (values: any) => {
    if (editingId) {
      // LOGIC SỬA: Tìm đúng ID đang sửa và cập nhật dữ liệu mới
      const updatedDestinations = destinations.map(d => 
        d.id === editingId ? { ...d, ...values } : d
      );
      setDestinations(updatedDestinations);
    } else {
      // LOGIC THÊM MỚI: Tạo ID mới và nối vào mảng cũ
      const newDest: Destination = { ...values, id: Math.random().toString() };
      setDestinations([...destinations, newDest]);
    }
    
    // Đóng modal và dọn dẹp
    setIsModalVisible(false);
    form.resetFields();
    setEditingId(null);
  };

  const columns = [
    { title: 'Tên địa điểm', dataIndex: 'name', key: 'name' },
    { title: 'Loại', dataIndex: 'type', key: 'type' },
    { title: 'Tổng chi phí', key: 'price', render: (_: any, record: Destination) => `${getPrice(record).toLocaleString()} đ` },
    { title: 'Rating', dataIndex: 'rating', key: 'rating' },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: Destination) => (
        <Space>
          {/* Gắn sự kiện showEditModal vào nút Sửa */}
          <Button type="link" onClick={() => showEditModal(record)}>Sửa</Button>
          <Popconfirm title="Chắc chắn xóa?" onConfirm={() => handleDelete(record.id)}>
            <Button type="link" danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const barChartOptions = {
    chart: { id: "basic-bar", toolbar: { show: false } },
    xaxis: { categories: ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5"] },
    title: { text: "Số lượt lịch trình được tạo theo tháng" }
  };

  return (
    <div>
      <Row gutter={24}>
        <Col span={14}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <h2>Quản lý điểm đến</h2>
            <Button type="primary" onClick={showAddModal}>+ Thêm điểm đến</Button>
          </div>
          <Table dataSource={destinations} columns={columns} rowKey="id" pagination={{ pageSize: 5 }} />
        </Col>
        <Col span={10}>
          <Card title="Thống kê hệ thống" style={{ height: '100%' }}>
            <Chart options={barChartOptions} series={[{ name: "Lượt tạo", data: [30, 40, 45, 50, 49] }]} type="bar" height={300} />
          </Card>
        </Col>
      </Row>

      <Modal 
        title={editingId ? "Sửa thông tin điểm đến" : "Thêm điểm đến mới"} 
        visible={isModalVisible} 
        onCancel={() => {
          setIsModalVisible(false);
          form.resetFields();
          setEditingId(null);
        }} 
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item name="name" label="Tên điểm đến" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="desc" label="Mô tả ngắn" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="type" label="Loại hình" rules={[{ required: true }]}>
            <Select>
              <Select.Option value="biển">Biển</Select.Option>
              <Select.Option value="núi">Núi</Select.Option>
              <Select.Option value="thành phố">Thành phố</Select.Option>
            </Select>
          </Form.Item>
          <Row gutter={16}>
            <Col span={8}><Form.Item name="costFood" label="Phí ăn uống" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} /></Form.Item></Col>
            <Col span={8}><Form.Item name="costLodging" label="Phí lưu trú" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} /></Form.Item></Col>
            <Col span={8}><Form.Item name="costTravel" label="Phí di chuyển" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} /></Form.Item></Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}><Form.Item name="visitTime" label="TG Tham quan (h)" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} /></Form.Item></Col>
            <Col span={12}><Form.Item name="rating" label="Đánh giá (1-5)" rules={[{ required: true }]}><InputNumber max={5} min={1} style={{ width: '100%' }} /></Form.Item></Col>
          </Row>
          <Form.Item name="image" label="URL Hình ảnh" rules={[{ required: true }]}><Input placeholder="https://..." /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Admin;