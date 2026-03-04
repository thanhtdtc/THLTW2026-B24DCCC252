import React, { useEffect, useState } from 'react';
import {
  Button,
  Card,
  Modal,
  Form,
  Input,
  Table,
  Space,
  Popconfirm,
  DatePicker,
  InputNumber,
  Select,
  Tabs,
  message,
  Progress,
} from 'antd';
import dayjs from 'dayjs';

const { TabPane } = Tabs;

interface Subject {
  id: string;
  name: string;
}

interface Session {
  id: string;
  subjectId: string;
  subjectName: string;
  date: string;
  duration: number;
  content: string;
}

const Bai2: React.FC = () => {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [goal, setGoal] = useState<number>(0);

  const [isSubjectModal, setIsSubjectModal] = useState(false);
  const [isSessionModal, setIsSessionModal] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);

  const [subjectForm] = Form.useForm();
  const [sessionForm] = Form.useForm();

  /* ================= LOAD DATA ================= */

  useEffect(() => {
    const s = localStorage.getItem('subjects');
    const ss = localStorage.getItem('sessions');
    const g = localStorage.getItem('goal');

    if (s) setSubjects(JSON.parse(s));
    if (ss) setSessions(JSON.parse(ss));
    if (g) setGoal(Number(g));
  }, []);

  /* ================= SUBJECT ================= */

  const handleSaveSubject = async () => {
    try {
      const values = await subjectForm.validateFields();

      let updated: Subject[];

      if (editingSubject) {
        updated = subjects.map((s) =>
          s.id === editingSubject.id ? { ...s, name: values.name } : s,
        );
      } else {
        updated = [
          ...subjects,
          { id: Date.now().toString(), name: values.name },
        ];
      }

      setSubjects(updated);
      localStorage.setItem('subjects', JSON.stringify(updated));

      setIsSubjectModal(false);
      setEditingSubject(null);
      subjectForm.resetFields();
      message.success('Lưu môn thành công');
    } catch (err) {}
  };

  const handleDeleteSubject = (id: string) => {
    const updated = subjects.filter((s) => s.id !== id);
    setSubjects(updated);
    localStorage.setItem('subjects', JSON.stringify(updated));
  };

  /* ================= SESSION ================= */

  const handleSaveSession = async () => {
    try {
      const values = await sessionForm.validateFields();

      const subject = subjects.find(
        (s) => s.id === values.subjectId,
      );

      const newSession: Session = {
        id: Date.now().toString(),
        subjectId: values.subjectId,
        subjectName: subject?.name || '',
        date: values.date.format('YYYY-MM-DD'),
        duration: values.duration,
        content: values.content,
      };

      const updated = [...sessions, newSession];
      setSessions(updated);
      localStorage.setItem('sessions', JSON.stringify(updated));

      setIsSessionModal(false);
      sessionForm.resetFields();
      message.success('Thêm buổi học thành công');
    } catch (err) {}
  };

  const handleDeleteSession = (id: string) => {
    const updated = sessions.filter((s) => s.id !== id);
    setSessions(updated);
    localStorage.setItem('sessions', JSON.stringify(updated));
  };

  /* ================= MONTHLY ================= */

  const currentMonth = dayjs().format('YYYY-MM');

  const totalHours = sessions
    .filter((s) => s.date.startsWith(currentMonth))
    .reduce((sum, s) => sum + s.duration, 0);

  const percent = goal
    ? Math.min((totalHours / goal) * 100, 100)
    : 0;

  /* ================= COLUMNS ================= */

  const subjectColumns = [
    { title: 'Tên môn', dataIndex: 'name' },
    {
      title: 'Hành động',
      render: (_: any, record: Subject) => (
        <Space>
          <Button
            onClick={() => {
              setEditingSubject(record);
              subjectForm.setFieldsValue(record);
              setIsSubjectModal(true);
            }}
          >
            Sửa
          </Button>

          <Popconfirm
            title="Xóa môn?"
            onConfirm={() =>
              handleDeleteSubject(record.id)
            }
          >
            <Button danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const sessionColumns = [
    { title: 'Môn', dataIndex: 'subjectName' },
    { title: 'Ngày', dataIndex: 'date' },
    { title: 'Giờ', dataIndex: 'duration' },
    { title: 'Nội dung', dataIndex: 'content' },
    {
      title: 'Hành động',
      render: (_: any, record: Session) => (
        <Popconfirm
          title="Xóa buổi học?"
          onConfirm={() =>
            handleDeleteSession(record.id)
          }
        >
          <Button danger>Xóa</Button>
        </Popconfirm>
      ),
    },
  ];

  /* ================= UI ================= */

  return (
    <Card title="📚 Quản lý tiến độ học tập">
      <Tabs defaultActiveKey="1">

        {/* ===== SUBJECT ===== */}
        <TabPane tab="Danh mục môn học" key="1">
          <Button
            type="primary"
            onClick={() => setIsSubjectModal(true)}
          >
            Thêm môn
          </Button>

          <Table
            style={{ marginTop: 20 }}
            dataSource={subjects}
            columns={subjectColumns}
            rowKey="id"
          />
        </TabPane>

        {/* ===== SESSION ===== */}
        <TabPane tab="Tiến độ học tập" key="2">
          <Button
            type="primary"
            onClick={() => setIsSessionModal(true)}
          >
            Thêm buổi học
          </Button>

          <Table
            style={{ marginTop: 20 }}
            dataSource={sessions.filter((s) =>
              s.date.startsWith(currentMonth),
            )}
            columns={sessionColumns}
            rowKey="id"
          />
        </TabPane>

        {/* ===== GOAL ===== */}
        <TabPane tab="Mục tiêu tháng" key="3">
          <Space direction="vertical" size="large">
            <div>
              Tổng giờ tháng này: {totalHours} giờ
            </div>

            <InputNumber
              min={1}
              value={goal}
              onChange={(v) => setGoal(v || 0)}
            />

            <Button
              type="primary"
              onClick={() => {
                localStorage.setItem(
                  'goal',
                  String(goal),
                );
                message.success('Đã lưu mục tiêu');
              }}
            >
              Lưu mục tiêu
            </Button>

            <Progress percent={percent} />

            <div>
              {totalHours >= goal
                ? '✅ Đã đạt mục tiêu'
                : '❌ Chưa đạt'}
            </div>
          </Space>
        </TabPane>
      </Tabs>

      {/* ===== MODAL SUBJECT ===== */}
      <Modal
        title={
          editingSubject ? 'Sửa môn' : 'Thêm môn'
        }
        visible={isSubjectModal}
        onOk={handleSaveSubject}
        onCancel={() => {
          setIsSubjectModal(false);
          setEditingSubject(null);
          subjectForm.resetFields();
        }}
      >
        <Form form={subjectForm} layout="vertical">
          <Form.Item
            label="Tên môn"
            name="name"
            rules={[
              {
                required: true,
                message: 'Nhập tên môn!',
              },
            ]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>

      {/* ===== MODAL SESSION ===== */}
      <Modal
        title="Thêm buổi học"
        visible={isSessionModal}
        onOk={handleSaveSession}
        onCancel={() => setIsSessionModal(false)}
      >
        <Form form={sessionForm} layout="vertical">
          <Form.Item
            label="Môn"
            name="subjectId"
            rules={[{ required: true }]}
          >
            <Select>
              {subjects.map((s) => (
                <Select.Option
                  key={s.id}
                  value={s.id}
                >
                  {s.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label="Ngày học"
            name="date"
            rules={[{ required: true }]}
          >
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            label="Số giờ"
            name="duration"
            rules={[{ required: true }]}
          >
            <InputNumber
              min={1}
              style={{ width: '100%' }}
            />
          </Form.Item>

          <Form.Item label="Nội dung" name="content">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default Bai2;