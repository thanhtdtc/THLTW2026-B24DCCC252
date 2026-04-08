import { Button, Form, Input, List } from "antd";
import { useEffect, useState } from "react";
import { getData, saveData } from "../utils";
import { Block } from "../types";

export default function BlockOfKnowledge() {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [form] = Form.useForm();

  useEffect(() => {
    setBlocks(getData("blocks"));
  }, []);

  const addBlock = (values: any) => {
    const newBlock = { id: Date.now().toString(), name: values.name };
    const updated = [...blocks, newBlock];
    setBlocks(updated);
    saveData("blocks", updated);
    form.resetFields();
  };

  return (
    <>
      <Form form={form} onFinish={addBlock} layout="inline">
        <Form.Item name="name" rules={[{ required: true }]}>
          <Input placeholder="Tên khối kiến thức" />
        </Form.Item>
        <Button type="primary" htmlType="submit">
          Thêm
        </Button>
      </Form>

      <List
        dataSource={blocks}
        renderItem={(item) => <List.Item>{item.name}</List.Item>}
      />
    </>
  );
}