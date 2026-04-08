import { Button, Form, Input, InputNumber, Table } from "antd";
import { useEffect, useState } from "react";
import { getData, saveData } from "../utils";

export default function SubjectForm() {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [form] = Form.useForm();

  useEffect(() => {
    setSubjects(getData("subjects"));
  }, []);

  const addSubject = (values: any) => {
    const newSubject = { id: Date.now().toString(), ...values };
    const updated = [...subjects, newSubject];
    setSubjects(updated);
    saveData("subjects", updated);
    form.resetFields();
  };

  return (
    <>
      <Form form={form} onFinish={addSubject} layout="inline">
        <Form.Item name="code" rules={[{ required: true }]}>
          <Input placeholder="Mã môn" />
        </Form.Item>

        <Form.Item name="name" rules={[{ required: true }]}>
          <Input placeholder="Tên môn" />
        </Form.Item>

        <Form.Item name="credit" rules={[{ required: true }]}>
          <InputNumber placeholder="Tín chỉ" />
        </Form.Item>

        <Button type="primary" htmlType="submit">
          Thêm
        </Button>
      </Form>

      <Table
        dataSource={subjects}
        rowKey="id"
        columns={[
          { title: "Mã", dataIndex: "code" },
          { title: "Tên môn", dataIndex: "name" },
          { title: "Tín chỉ", dataIndex: "credit" },
        ]}
      />
    </>
  );
}