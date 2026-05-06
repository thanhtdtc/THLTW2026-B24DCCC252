import React, { useContext, useEffect } from 'react';
import { Modal, Form, Input, Select } from 'antd';
import { TaskContext } from '../TaskContext';

const TaskFormModal: React.FC = () => {
  const context = useContext(TaskContext);
  if (!context) return null;
  const { isModalVisible, closeModal, editingTask, tasks, setTasks } = context;
  const [form] = Form.useForm();

  useEffect(() => {
    if (isModalVisible) {
      if (editingTask) {
        form.setFieldsValue(editingTask);
      } else {
        form.resetFields();
        form.setFieldsValue({ status: 'Cần làm', priority: 'Trung bình', tags: [] });
      }
    }
  }, [isModalVisible, editingTask, form]);

  const handleFinish = (values: any) => {
    if (editingTask) {
      setTasks(tasks.map(t => t.id === editingTask.id ? { ...t, ...values } : t));
    } else {
      setTasks([...tasks, { ...values, id: Math.random().toString() }]);
    }
    closeModal();
  };

  return (
    <Modal 
      title={editingTask ? "Chỉnh sửa công việc" : "Thêm công việc mới"} 
      visible={isModalVisible}  // Dùng visible chuẩn Antd v4
      onCancel={closeModal} 
      onOk={() => form.submit()}
      okText="Lưu lại"
      cancelText="Hủy"
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Form.Item name="name" label="Tên công việc" rules={[{ required: true, message: 'Vui lòng nhập tên công việc' }]}><Input /></Form.Item>
        <Form.Item name="description" label="Mô tả chi tiết"><Input.TextArea rows={3} /></Form.Item>
        
        <Form.Item name="deadline" label="Hạn chót (Deadline)" rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}>
          <Input type="date" style={{ width: '100%' }} />
        </Form.Item>
        
        <Form.Item name="priority" label="Mức độ ưu tiên">
          <Select>
            <Select.Option value="Cao">Cao</Select.Option>
            <Select.Option value="Trung bình">Trung bình</Select.Option>
            <Select.Option value="Thấp">Thấp</Select.Option>
          </Select>
        </Form.Item>
        
        <Form.Item name="tags" label="Thẻ (Tags)">
          <Select mode="tags" placeholder="Gõ tên tag và nhấn Enter" />
        </Form.Item>
        
        {/* Trường ẩn để giữ trạng thái khi thêm mới */}
        <Form.Item name="status" hidden><Input /></Form.Item>
      </Form>
    </Modal>
  );
};
export default TaskFormModal;