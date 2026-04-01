import React, { useState } from "react";
import {
  Table,
  Button,
  Tag,
  Space,
  Modal,
  Input,
  message,
} from "antd";

interface Application {
  id: number;
  name: string;
  email: string;
  club: string;
  status: string;
  note?: string;
}

const ApplicationTable: React.FC = () => {
  const [apps, setApps] = useState<Application[]>([
    {
      id: 1,
      name: "Nguyễn Văn B",
      email: "b@gmail.com",
      club: "CLB IT",
      status: "Pending",
    },
    {
      id: 2,
      name: "Trần Văn C",
      email: "c@gmail.com",
      club: "CLB IT",
      status: "Pending",
    },
  ]);

  const [selectedRowKeys, setSelectedRowKeys] =
    useState<number[]>([]);

  // duyệt đơn
  const approve = (id: number) => {
    setApps(
      apps.map(a =>
        a.id === id
          ? { ...a, status: "Approved" }
          : a
      )
    );

    message.success("Đã duyệt");
  };

  // từ chối đơn
  const reject = (id: number) => {
    let reason = "";

    Modal.confirm({
      title: "Nhập lý do từ chối",
      content: (
        <Input
          onChange={e =>
            (reason = e.target.value)
          }
          placeholder="Lý do"
        />
      ),
      onOk() {
        if (!reason) {
          message.error("Nhập lý do!");
          return Promise.reject();
        }

        setApps(
          apps.map(a =>
            a.id === id
              ? {
                  ...a,
                  status: "Rejected",
                  note: reason,
                }
              : a
          )
        );

        message.success("Đã từ chối");
        return Promise.resolve();
      },
    });
  };

  // duyệt nhiều
  const approveSelected = () => {
    setApps(
      apps.map(a =>
        selectedRowKeys.includes(a.id)
          ? { ...a, status: "Approved" }
          : a
      )
    );

    message.success("Đã duyệt nhiều đơn");
  };

  const columns = [
    {
      title: "Họ tên",
      dataIndex: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
    },
    {
      title: "CLB",
      dataIndex: "club",
    },
    {
      title: "Trạng thái",
      render: (_: any, r: Application) => {
        if (r.status === "Approved")
          return (
            <Tag color="green">
              Approved
            </Tag>
          );

        if (r.status === "Rejected")
          return (
            <Tag color="red">
              Rejected
            </Tag>
          );

        return <Tag>Pending</Tag>;
      },
    },
    {
      title: "Thao tác",
      render: (_: any, r: Application) => (
        <Space>
          <Button
            type="link"
            onClick={() =>
              approve(r.id)
            }
          >
            Duyệt
          </Button>

          <Button
            type="link"
            danger
            onClick={() =>
              reject(r.id)
            }
          >
            Từ chối
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      {selectedRowKeys.length > 0 && (
        <Button
          type="primary"
          onClick={approveSelected}
          style={{
            marginBottom: 10,
          }}
        >
          Duyệt nhiều (
          {selectedRowKeys.length})
        </Button>
      )}

      <Table
        rowKey="id"
        columns={columns}
        dataSource={apps}
        rowSelection={{
          selectedRowKeys,
          onChange: keys =>
            setSelectedRowKeys(
              keys as number[]
            ),
        }}
      />
    </>
  );
};

export default ApplicationTable;