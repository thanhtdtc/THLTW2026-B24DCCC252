import { useEffect, useState } from "react";
import { Form, Select, InputNumber, Button, message, Table } from "antd";

export default function ExamStructureForm() {
  const [blocks, setBlocks] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [structures, setStructures] = useState<any[]>([]);
  const [form] = Form.useForm();

  useEffect(() => {
    const blockData = JSON.parse(localStorage.getItem("blocks") || "[]");
    const subjectData = JSON.parse(localStorage.getItem("subjects") || "[]");
    const structureData = JSON.parse(localStorage.getItem("examStructures") || "[]");

    setBlocks(blockData);
    setSubjects(subjectData);
    setStructures(structureData);
  }, []);

  const saveStructure = (values: any) => {
    const newStructure = {
      id: Date.now(),
      ...values
    };

    const updated = [...structures, newStructure];

    localStorage.setItem("examStructures", JSON.stringify(updated));
    setStructures(updated);

    message.success("Lưu cấu trúc đề thành công");
    form.resetFields();
  };

  const columns = [
    {
      title: "Môn học",
      render: (record: any) =>
        subjects.find(s => s.id === record.subjectId)?.name
    },
    {
      title: "Khối kiến thức",
      render: (record: any) =>
        blocks.find(b => b.id === record.blockId)?.name
    },
    {
      title: "Mức độ",
      dataIndex: "difficulty"
    },
    {
      title: "Số câu",
      dataIndex: "quantity"
    }
  ];

  return (
    <>
      <Form form={form} layout="vertical" onFinish={saveStructure}>

        <Form.Item
          name="subjectId"
          label="Môn học"
          rules={[{ required: true }]}
        >
          <Select placeholder="Chọn môn học">
            {subjects.map(s => (
              <Select.Option key={s.id} value={s.id}>
                {s.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="blockId"
          label="Khối kiến thức"
          rules={[{ required: true }]}
        >
          <Select placeholder="Chọn khối kiến thức">
            {blocks.map(b => (
              <Select.Option key={b.id} value={b.id}>
                {b.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="difficulty"
          label="Mức độ"
          rules={[{ required: true }]}
        >
          <Select>
            <Select.Option value="Dễ">Dễ</Select.Option>
            <Select.Option value="Trung bình">Trung bình</Select.Option>
            <Select.Option value="Khó">Khó</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="quantity"
          label="Số câu"
          rules={[{ required: true }]}
        >
          <InputNumber min={1} />
        </Form.Item>

        <Button type="primary" htmlType="submit">
          Lưu cấu trúc đề
        </Button>
      </Form>

      <br />

      <Table
        dataSource={structures}
        columns={columns}
        rowKey="id"
        pagination={false}
      />
    </>
  );
}