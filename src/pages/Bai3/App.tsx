import React from "react";
import { Tabs } from "antd";

import ClubTable from "./components/Club/ClubTable";
import ApplicationTable from "./components/Application/ApplicationTable";
import MemberTable from "./components/Member/MemberTable";
import ReportChart from "./components/Report/ReportChart";

const { TabPane } = Tabs;

const App = () => {
  return (
    <div style={{ padding: 20 }}>
      <h2>Hệ thống quản lý CLB</h2>

      <Tabs defaultActiveKey="1">
        <TabPane tab="Câu lạc bộ" key="1">
          <ClubTable />
        </TabPane>

        <TabPane tab="Đơn đăng ký" key="2">
          <ApplicationTable />
        </TabPane>

        <TabPane tab="Thành viên" key="3">
          <MemberTable />
        </TabPane>

        <TabPane tab="Thống kê" key="4">
          <ReportChart />
        </TabPane>
      </Tabs>
    </div>
  );
};

export default App;