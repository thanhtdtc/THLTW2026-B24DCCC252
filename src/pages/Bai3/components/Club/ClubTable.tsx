import React, { useState } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  DatePicker,
  Switch,
  Space,
  Tag,
  message,
} from "antd";
import dayjs from "dayjs";

interface Club {
  id: number;
  name: string;
  founded: string;
  leader: string;
  active: boolean;
}

const ClubTable: React.FC = () => {
  const [clubs, setClubs] = useState<Club[]>([
    {
      id: 1,
      name: "CLB IT",
      founded: "2020-01-01",
      leader: "Nguyễn Văn A",
      active: true,
    },
  ]);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] =
    useState<Club | null>(null);

  const [form] = Form.useForm();

  let clubId = clubs.length + 1;

  // mở form thêm
  const openAdd = () => {
    setEditing(null);
    form.resetFields();
    setOpen(true);
  };

  // mở form sửa
  const openEdit = (record: Club) => {
    setEditing(record);

    form.setFieldsValue({
      ...record,
      founded: dayjs(record.founded),
    });

    setOpen(true);
  };

  // xóa
  const deleteClub = (id: number) => {
    setClubs(clubs.filter(c => c.id !== id));
    message.success("Đã xóa CLB");
  };

  // lưu
  const save = (values: any) => {
    const newData: Club = {
      id: editing ? editing.id : clubId,
      name: values.name,
      leader: values.leader,
      active: values.active || false,
      founded:
        values.founded.format("YYYY-MM-DD"),
    };

    if (editing) {
      setClubs(
        clubs.map(c =>
          c.id === editing.id
            ? newData
            : c
        )
      );
      message.success("Đã cập nhật CLB");
    } else {
      setClubs([...clubs, newData]);
      message.success("Đã thêm CLB");
    }

    setOpen(false);
  };

  const columns = [
    {
      title: "Tên CLB",
      dataIndex: "name",
    },
    {
      title: "Ngày thành lập",
      dataIndex: "founded",
    },
    {
      title: "Chủ nhiệm",
      dataIndex: "leader",
    },
    {
      title: "Hoạt động",
      dataIndex: "active",
      render: (v: boolean) =>
        v ? (
          <Tag color="green">Có</Tag>
        ) : (
          <Tag color="red">Không</Tag>
        ),
    },
    {
      title: "Thao tác",
      render: (_: any, record: Club) => (
        <Space>
          <Button
            type="link"
            onClick={() =>
              openEdit(record)
            }
          >
            Sửa
          </Button>

          <Button
            type="link"
            danger
            onClick={() =>
              deleteClub(record.id)
            }
          >
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Button
        type="primary"
        onClick={openAdd}
        style={{ marginBottom: 10 }}
      >
        Thêm CLB
      </Button>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={clubs}
      />

      <Modal
        visible={open}
        title="Câu lạc bộ"
        onCancel={() => setOpen(false)}
        onOk={() => form.submit()}
        destroyOnClose
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={save}
        >
          <Form.Item
            name="name"
            label="Tên CLB"
            rules={[
              {
                required: true,
                message:
                  "Nhập tên CLB",
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="founded"
            label="Ngày thành lập"
            rules={[
              {
                required: true,
                message:
                  "Chọn ngày",
              },
            ]}
          >
            <DatePicker />
          </Form.Item>

          <Form.Item
            name="leader"
            label="Chủ nhiệm"
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="active"
            label="Hoạt động"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default ClubTable;