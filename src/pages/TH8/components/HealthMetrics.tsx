import React, { useContext, useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Popconfirm, Tag } from 'antd';
import { FitnessContext } from '../FitnessContext';
import { HealthMetric } from '../data';

const HealthMetrics: React.FC = () => {
  const context = useContext(FitnessContext);
  if (!context) return null;
  const { metrics, setMetrics } = context;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  const getBmiTagColor = (bmi: number) => {
    if (bmi < 18.5) return 'blue';
    if (bmi < 25) return 'green';
    if (bmi < 30) return 'gold';
    return 'red';
  };

  const handleFinish = (values: any) => {
    // Tự động tính BMI: Cân nặng / (Chiều cao/100)^2
    const heightInMeters = values.height / 100;
    const bmi = parseFloat((values.weight / (heightInMeters * heightInMeters)).toFixed(2));
    
    // Đã bỏ values.date.format() vì Input type="date" đã là chuỗi chuẩn
    const newRecord = { ...values, id: Math.random().toString(), bmi };
    setMetrics([...metrics, newRecord]);
    setIsModalOpen(false);
  };

  const columns = [
    { title: 'Ngày', dataIndex: 'date' },
    { title: 'Cân nặng (kg)', dataIndex: 'weight' },
    { title: 'Chiều cao (cm)', dataIndex: 'height' },
    { title: 'BMI', dataIndex: 'bmi', render: (bmi: number) => <Tag color={getBmiTagColor(bmi)}>{bmi}</Tag> },
    { title: 'Nhịp tim (bpm)', dataIndex: 'restingHeartRate' },
    { title: 'Giấc ngủ (h)', dataIndex: 'sleepHours' },
    { title: 'Hành động', render: (_: any, record: HealthMetric) => (
        <Popconfirm title="Bạn có chắc muốn xóa chỉ số này?" onConfirm={() => setMetrics(metrics.filter(m => m.id !== record.id))}><Button danger type="link">Xóa</Button></Popconfirm>
      )
    }
  ];

  return (
    <div>
      <Button type="primary" onClick={() => { form.resetFields(); setIsModalOpen(true); }} style={{ marginBottom: 16 }}>+ Thêm chỉ số ngày</Button>
      <Table columns={columns} dataSource={metrics} rowKey="id" />

      {/* Sửa open thành visible ở Modal */}
      <Modal title="Ghi nhận chỉ số sức khỏe" visible={isModalOpen} onCancel={() => setIsModalOpen(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item name="date" label="Ngày ghi" rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}>
            <Input type="date" style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="weight" label="Cân nặng (kg)" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} min={1} /></Form.Item>
          <Form.Item name="height" label="Chiều cao (cm)" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} min={1} /></Form.Item>
          <Form.Item name="restingHeartRate" label="Nhịp tim nghỉ (bpm)"><InputNumber style={{ width: '100%' }} min={0} /></Form.Item>
          <Form.Item name="sleepHours" label="Giờ ngủ (h)"><InputNumber style={{ width: '100%' }} min={0} /></Form.Item>
        </Form>
      </Modal>
    </div>
  );
};
export default HealthMetrics;