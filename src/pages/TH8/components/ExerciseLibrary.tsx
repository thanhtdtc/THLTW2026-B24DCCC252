import React, { useContext, useState } from 'react';
import { Card, Row, Col, Tag, Input, Select, Button, Modal, Form, InputNumber, Popconfirm, Space, Typography, Divider } from 'antd';
import { EditOutlined, DeleteOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { FitnessContext } from '../FitnessContext';
import { Exercise } from '../data';

const { Title, Paragraph, Text } = Typography;

const ExerciseLibrary: React.FC = () => {
  const context = useContext(FitnessContext);
  if (!context) return null;
  const { exercises, setExercises } = context;

  // State cho bộ lọc
  const [searchText, setSearchText] = useState('');
  const [filterMuscle, setFilterMuscle] = useState<string | null>(null);
  const [filterDifficulty, setFilterDifficulty] = useState<string | null>(null);

  // State cho Modal chi tiết
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  // State cho Modal Form (Thêm/Sửa)
  const [formModalVisible, setFormModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();

  // Xử lý Xóa
  const handleDelete = (id: string) => {
    setExercises(exercises.filter(ex => ex.id !== id));
  };

  // Xử lý Lưu (Thêm/Sửa)
  const handleFinish = (values: any) => {
    if (editingId) {
      setExercises(exercises.map(ex => ex.id === editingId ? { ...ex, ...values } : ex));
    } else {
      setExercises([...exercises, { ...values, id: Math.random().toString() }]);
    }
    setFormModalVisible(false);
  };

  // Mở Form Thêm/Sửa
  const openFormModal = (record?: Exercise) => {
    form.resetFields();
    if (record) {
      setEditingId(record.id);
      form.setFieldsValue(record);
    } else {
      setEditingId(null);
    }
    setFormModalVisible(true);
  };

  // Mở Xem chi tiết
  const openDetail = (record: Exercise) => {
    setSelectedExercise(record);
    setDetailModalVisible(true);
  };

  // Logic lọc dữ liệu
  const filteredExercises = exercises.filter(ex => {
    const matchName = ex.name.toLowerCase().includes(searchText.toLowerCase());
    const matchMuscle = filterMuscle ? ex.muscleGroup === filterMuscle : true;
    const matchDifficulty = filterDifficulty ? ex.difficulty === filterDifficulty : true;
    return matchName && matchMuscle && matchDifficulty;
  });

  const getDifficultyColor = (diff: string) => {
    if (diff === 'Dễ') return 'green';
    if (diff === 'Trung bình') return 'orange';
    return 'red';
  };

  return (
    <div>
      {/* KHU VỰC BỘ LỌC VÀ NÚT THÊM */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }} align="middle">
        <Col xs={24} md={8}>
          <Input.Search placeholder="Tìm kiếm tên bài tập..." onChange={e => setSearchText(e.target.value)} allowClear />
        </Col>
        <Col xs={12} md={5}>
          <Select placeholder="Chọn nhóm cơ" allowClear style={{ width: '100%' }} onChange={setFilterMuscle}>
            {['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body'].map(m => (
              <Select.Option key={m} value={m}>{m}</Select.Option>
            ))}
          </Select>
        </Col>
        <Col xs={12} md={5}>
          <Select placeholder="Mức độ khó" allowClear style={{ width: '100%' }} onChange={setFilterDifficulty}>
            <Select.Option value="Dễ">Dễ</Select.Option>
            <Select.Option value="Trung bình">Trung bình</Select.Option>
            <Select.Option value="Khó">Khó</Select.Option>
          </Select>
        </Col>
        <Col xs={24} md={6} style={{ textAlign: 'right' }}>
          <Button type="primary" onClick={() => openFormModal()}>+ Thêm bài tập</Button>
        </Col>
      </Row>

      {/* DANH SÁCH BÀI TẬP (GRID 3 CỘT) */}
      <Row gutter={[24, 24]}>
        {filteredExercises.length > 0 ? filteredExercises.map(ex => (
          <Col xs={24} sm={12} md={8} key={ex.id}>
            <Card 
              hoverable 
              style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
              bodyStyle={{ flexGrow: 1 }}
              actions={[
                <InfoCircleOutlined key="info" onClick={() => openDetail(ex)} style={{ color: '#1890ff' }} />,
                <EditOutlined key="edit" onClick={() => openFormModal(ex)} />,
                <Popconfirm title="Xóa bài tập này?" onConfirm={() => handleDelete(ex.id)}>
                  <DeleteOutlined key="delete" style={{ color: '#ff4d4f' }} />
                </Popconfirm>
              ]}
            >
              <Card.Meta 
                title={<span style={{ fontSize: 18 }}>{ex.name}</span>} 
                description={<Tag color={getDifficultyColor(ex.difficulty)} style={{ marginBottom: 12 }}>{ex.difficulty}</Tag>}
              />
              <Paragraph ellipsis={{ rows: 2 }} style={{ color: '#666', minHeight: 44 }}>
                {ex.description}
              </Paragraph>
              <div style={{ marginTop: 12 }}>
                <Text strong>Cơ tác động: </Text> <Tag color="blue">{ex.muscleGroup}</Tag>
              </div>
              <div style={{ marginTop: 8 }}>
                <Text strong>Calo đốt: </Text> <Text type="danger">{ex.caloriesPerHour} kcal/h</Text>
              </div>
            </Card>
          </Col>
        )) : <Col span={24}><Text type="secondary">Không tìm thấy bài tập phù hợp.</Text></Col>}
      </Row>

      {/* 1. MODAL XEM CHI TIẾT */}
      <Modal 
        title={<Title level={3} style={{ margin: 0 }}>{selectedExercise?.name}</Title>}
        visible={detailModalVisible} 
        onCancel={() => setDetailModalVisible(false)} 
        footer={[<Button key="close" type="primary" onClick={() => setDetailModalVisible(false)}>Đóng</Button>]}
      >
        {selectedExercise && (
          <div>
            <Space size="large" style={{ marginBottom: 16 }}>
              <Tag color={getDifficultyColor(selectedExercise.difficulty)}>{selectedExercise.difficulty}</Tag>
              <Tag color="blue">{selectedExercise.muscleGroup}</Tag>
              <Text type="danger" strong>🔥 {selectedExercise.caloriesPerHour} kcal/giờ</Text>
            </Space>
            <Divider style={{ margin: '12px 0' }} />
            <Title level={5}>Hướng dẫn thực hiện:</Title>
            <Paragraph style={{ fontSize: 16, lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>
              {selectedExercise.description}
            </Paragraph>
          </div>
        )}
      </Modal>

      {/* 2. MODAL FORM THÊM / SỬA */}
      <Modal 
        title={editingId ? "Chỉnh sửa bài tập" : "Thêm bài tập mới"} 
        visible={formModalVisible} 
        onCancel={() => setFormModalVisible(false)} 
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item name="name" label="Tên bài tập" rules={[{ required: true, message: 'Vui lòng nhập tên' }]}><Input /></Form.Item>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="muscleGroup" label="Nhóm cơ chính" rules={[{ required: true, message: 'Vui lòng chọn' }]}>
                <Select>
                  {['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body'].map(m => (
                    <Select.Option key={m} value={m}>{m}</Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="difficulty" label="Mức độ khó" rules={[{ required: true, message: 'Vui lòng chọn' }]}>
                <Select>
                  <Select.Option value="Dễ">Dễ</Select.Option>
                  <Select.Option value="Trung bình">Trung bình</Select.Option>
                  <Select.Option value="Khó">Khó</Select.Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="caloriesPerHour" label="Calo đốt trung bình / giờ (kcal)" rules={[{ required: true }]}>
            <InputNumber style={{ width: '100%' }} min={0} />
          </Form.Item>

          <Form.Item name="description" label="Hướng dẫn thực hiện (Mô tả chi tiết)" rules={[{ required: true }]}>
            <Input.TextArea rows={5} placeholder="Nhập các bước thực hiện bài tập..." />
          </Form.Item>
        </Form>
      </Modal>

    </div>
  );
};

export default ExerciseLibrary;