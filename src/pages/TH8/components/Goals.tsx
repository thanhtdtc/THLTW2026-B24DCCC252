import React, { useContext, useState } from 'react';
import { Card, Button, Drawer, Form, Input, Select, InputNumber, Popconfirm, Progress, Radio, Row, Col } from 'antd';
import { FitnessContext } from '../FitnessContext';

const Goals: React.FC = () => {
  const context = useContext(FitnessContext);
  if (!context) return null;
  const { goals, setGoals } = context;

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [filter, setFilter] = useState<string>('Tất cả');
  const [form] = Form.useForm();

  const handleUpdateCurrent = (id: string, newVal: number | null) => {
    if (newVal !== null) setGoals(goals.map(g => g.id === id ? { ...g, currentValue: newVal } : g));
  };

  const handleFinish = (values: any) => {
    setGoals([...goals, { ...values, id: Math.random().toString(), status: 'Đang thực hiện', currentValue: 0 }]);
    setIsDrawerOpen(false);
  };

  const filteredGoals = filter === 'Tất cả' ? goals : goals.filter(g => g.status === filter);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        {/* Thay thế Segmented bằng Radio.Group để tránh lỗi phiên bản */}
        <Radio.Group 
          options={['Tất cả', 'Đang thực hiện', 'Đã đạt', 'Đã hủy']} 
          value={filter} 
          onChange={e => setFilter(e.target.value)} 
          optionType="button"
          buttonStyle="solid"
        />
        <Button type="primary" onClick={() => { form.resetFields(); setIsDrawerOpen(true); }}>+ Thêm mục tiêu</Button>
      </div>

      <Row gutter={[16, 16]}>
        {filteredGoals.map(goal => {
          const percent = Math.min(100, Math.round((goal.currentValue / goal.targetValue) * 100));
          return (
            <Col span={8} key={goal.id}>
              <Card title={goal.name} extra={<Popconfirm title="Xóa mục tiêu này?" onConfirm={() => setGoals(goals.filter(g => g.id !== goal.id))}><Button type="text" danger>Xóa</Button></Popconfirm>}>
                <p>Loại: <strong>{goal.type}</strong></p>
                <p>Deadline: <strong>{goal.deadline}</strong></p>
                <Progress percent={percent} status={percent >= 100 ? 'success' : 'active'} style={{ marginBottom: 16 }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span>Hiện tại:</span>
                  <InputNumber value={goal.currentValue} onChange={(val) => handleUpdateCurrent(goal.id, val)} />
                  <span>/ {goal.targetValue}</span>
                </div>
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* Sửa open thành visible ở Drawer */}
      <Drawer title="Thêm mục tiêu mới" placement="right" onClose={() => setIsDrawerOpen(false)} visible={isDrawerOpen} width={400}>
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item name="name" label="Tên mục tiêu" rules={[{ required: true, message: 'Nhập tên mục tiêu' }]}><Input /></Form.Item>
          <Form.Item name="type" label="Loại" rules={[{ required: true }]}>
            <Select><Select.Option value="Giảm cân">Giảm cân</Select.Option><Select.Option value="Tăng cơ">Tăng cơ</Select.Option><Select.Option value="Cải thiện sức bền">Cải thiện sức bền</Select.Option><Select.Option value="Khác">Khác</Select.Option></Select>
          </Form.Item>
          <Form.Item name="targetValue" label="Giá trị mục tiêu" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} min={1} /></Form.Item>
          <Form.Item name="deadline" label="Deadline (Ngày)">
            <Input type="date" style={{ width: '100%' }} />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>Lưu mục tiêu</Button>
        </Form>
      </Drawer>
    </div>
  );
};
export default Goals;