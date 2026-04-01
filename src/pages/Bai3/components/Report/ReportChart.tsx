import React from "react";
import { Card, Row, Col } from "antd";

import {
  clubs,
  applications,
} from "../../data/store";

const ReportChart: React.FC = () => {
  // tổng CLB
  const totalClubs = clubs.length;

  // thống kê trạng thái
  const pending =
    applications.filter(
      a => a.status === "Pending"
    ).length;

  const approved =
    applications.filter(
      a => a.status === "Approved"
    ).length;

  const rejected =
    applications.filter(
      a => a.status === "Rejected"
    ).length;

  // thống kê theo CLB
  const clubStats = clubs.map(
    club => {
      const count =
        applications.filter(
          a => a.club === club.name
        ).length;

      return {
        club: club.name,
        count,
      };
    }
  );

  return (
    <div>
      <Row gutter={16}>
        <Col span={6}>
          <Card title="Số CLB">
            {totalClubs}
          </Card>
        </Col>

        <Col span={6}>
          <Card title="Pending">
            {pending}
          </Card>
        </Col>

        <Col span={6}>
          <Card title="Approved">
            {approved}
          </Card>
        </Col>

        <Col span={6}>
          <Card title="Rejected">
            {rejected}
          </Card>
        </Col>
      </Row>

      <br />

      <Card title="Số đơn theo CLB">
        {clubStats.map(
          (item, index) => (
            <p key={index}>
              {item.club} :{" "}
              {item.count} đơn
            </p>
          )
        )}
      </Card>
    </div>
  );
};

export default ReportChart;
