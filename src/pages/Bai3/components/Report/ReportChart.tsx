
import React from "react";
import { Card } from "antd";
import { clubs, applications } from "../../data/mockData";

const ReportChart = () => {
  return (
    <Card title="Thống kê">
      <p>Số CLB: {clubs.length}</p>
      <p>
        Pending:
        {
          applications.filter(
            (a) => a.status === "Pending"
          ).length
        }
      </p>
      <p>
        Approved:
        {
          applications.filter(
            (a) => a.status === "Approved"
          ).length
        }
      </p>
      <p>
        Rejected:
        {
          applications.filter(
            (a) => a.status === "Rejected"
          ).length
        }
      </p>
    </Card>
  );
};

export default ReportChart;
