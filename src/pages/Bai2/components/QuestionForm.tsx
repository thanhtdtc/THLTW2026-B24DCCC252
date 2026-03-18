import { Button, Form, Input, Select, Table } from "antd";
import { useEffect, useState } from "react";
import { getData, saveData } from "../utils";

export default function QuestionForm() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [blocks, setBlocks] = useState<any[]>([]);
  const [form] = Form.useForm();

  useEffect(() => {
    setQuestions(getData("questions"));
    setSubjects(getData("subjects"));
    setBlocks(getData("blocks"));
  }, []);

  const addQuestion = (values: any) => {
    const newQuestion = { id: Date.now().toString(), ...values };
    const updated = [...questions, newQuestion];

    setQuestions(updated);
    saveData("questions", updated);
    form.resetFields();
  };

  return (
    <>
      <Form form={form} onFinish={addQuestion} layout="vertical">

        <Form.Item name="content" label="Nội dung câu hỏi" rules={[{ required: true }]}>
          <Input.TextArea />
        </Form.Item>

        <Form.Item name="subjectId" label="Môn học">
          <Select>
            {subjects.map((s) => (
              <Select.Option key={s.id} value={s.id}>
                {s.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item name="blockId" label="Khối kiến thức">
          <Select>
            {blocks.map((b) => (
              <Select.Option key={b.id} value={b.id}>
                {b.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item name="difficulty" label="Mức độ">
          <Select>
            <Select.Option value="Dễ">Dễ</Select.Option>
            <Select.Option value="Trung bình">Trung bình</Select.Option>
            <Select.Option value="Khó">Khó</Select.Option>
            <Select.Option value="Rất khó">Rất khó</Select.Option>
          </Select>
        </Form.Item>

        <Button type="primary" htmlType="submit">
          Thêm câu hỏi
        </Button>
      </Form>

      <Table
        dataSource={questions}
        rowKey="id"
        columns={[
          { title: "Câu hỏi", dataIndex: "content" },
          { title: "Mức độ", dataIndex: "difficulty" },
        ]}
      />
    </>
  );
}