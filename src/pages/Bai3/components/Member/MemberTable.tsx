import React, { useState } from "react";
import {
  Table,
  Button,
  Modal,
  Select,
  message,
} from "antd";

import {
  members,
  setMembers,
  clubs,
} from "../../data/store";

const MemberTable: React.FC = () => {
  const [memberList, setMemberList] =
    useState(members);

  const [selectedRowKeys, setSelectedRowKeys] =
    useState<React.Key[]>([]);

  const [open, setOpen] = useState(false);

  const [newClub, setNewClub] =
    useState<string>("");

  const openModal = () => {
    if (selectedRowKeys.length === 0) {
      message.warning(
        "Chọn thành viên trước"
      );
      return;
    }

    setOpen(true);
  };

  const transfer = () => {
    if (!newClub) {
      message.error("Chọn CLB");
      return;
    }

    const updated =
      memberList.map(m =>
        selectedRowKeys.includes(
          m.id
        )
          ? {
              ...m,
              club: newClub,
            }
          : m
      );

    setMemberList(updated);
    setMembers(updated);

    message.success(
      "Đã chuyển CLB"
    );

    setOpen(false);
    setSelectedRowKeys([]);
  };

  const columns = [
    {
      title: "Tên",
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
  ];

  return (
    <>
      <Button
        type="primary"
        onClick={openModal}
        style={{ marginBottom: 10 }}
      >
        Chuyển CLB
      </Button>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={memberList}
        rowSelection={{
          selectedRowKeys,
          onChange: keys =>
            setSelectedRowKeys(keys),
        }}
      />

      <Modal
        visible={open}
        title="Chọn CLB mới"
        onOk={transfer}
        onCancel={() => setOpen(false)}
      >
        <Select
          style={{ width: "100%" }}
          placeholder="Chọn CLB"
          onChange={value =>
            setNewClub(value)
          }
          options={clubs.map(c => ({
            label: c.name,
            value: c.name,
          }))}
        />
      </Modal>
    </>
  );
};

export default MemberTable;