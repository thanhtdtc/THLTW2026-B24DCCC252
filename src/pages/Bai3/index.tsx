import React, { useState } from "react";
import {
  Layout,
  Tabs,
  Form,
  Input,
  Button,
  Table,
  Select,
  DatePicker,
  TimePicker,
  message,
  Tag,
  Rate,
} from "antd";
import type { ColumnsType } from "antd/es/table";

const { Content } = Layout;

// ================= TYPES =================
interface Employee {
  id: number;
  name: string;
  maxPerDay: number;
  workStart: string;
  workEnd: string;
}

interface Service {
  id: number;
  name: string;
  price: number;
  duration: number;
}

interface Appointment {
  id: number;
  employeeId: number;
  serviceId: number;
  time: string;
  status: string;
  rating?: number;
  feedback?: string;
}

// ================= APP =================
const App: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filterEmp, setFilterEmp] = useState<number | null>(null);

  // ================= EMPLOYEE =================
  const addEmployee = (values: any) => {
    setEmployees([
      ...employees,
      {
        id: Date.now(),
        name: values.name,
        maxPerDay: Number(values.maxPerDay),
        workStart: values.work[0].format("HH:mm"),
        workEnd: values.work[1].format("HH:mm"),
      },
    ]);
    message.success("Thêm nhân viên");
  };

  const deleteEmployee = (id: number) => {
    setEmployees(employees.filter((e) => e.id !== id));
  };

  // ================= SERVICE =================
  const addService = (values: any) => {
    setServices([
      ...services,
      {
        id: Date.now(),
        name: values.name,
        price: Number(values.price),
        duration: Number(values.duration),
      },
    ]);
    message.success("Thêm dịch vụ");
  };

  const deleteService = (id: number) => {
    setServices(services.filter((s) => s.id !== id));
  };

  // ================= APPOINTMENT =================
  const addAppointment = (values: any) => {
    const time = values.time.format("YYYY-MM-DD HH:mm");
    const date = values.time.format("YYYY-MM-DD");
    const hour = values.time.format("HH:mm");

    const emp = employees.find((e) => e.id === values.employeeId);
    if (!emp) return;

    if (hour < emp.workStart || hour > emp.workEnd) {
      message.error("Ngoài giờ làm!");
      return;
    }

    const isDuplicate = appointments.some(
      (a) => a.employeeId === values.employeeId && a.time === time
    );

    if (isDuplicate) {
      message.error("Trùng lịch!");
      return;
    }

    const count = appointments.filter(
      (a) =>
        a.employeeId === values.employeeId &&
        a.time.startsWith(date)
    ).length;

    if (count >= emp.maxPerDay) {
      message.error("Đã đủ khách!");
      return;
    }

    setAppointments([
      ...appointments,
      {
        id: Date.now(),
        employeeId: values.employeeId,
        serviceId: values.serviceId,
        time,
        status: "Chờ duyệt",
      },
    ]);

    message.success("Đặt lịch thành công");
  };

  const updateStatus = (id: number, status: string) => {
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status } : a
      )
    );
  };

  const addRating = (id: number, rating: number) => {
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, rating } : a
      )
    );
  };

  const addFeedback = (id: number, feedback: string) => {
    setAppointments((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, feedback } : a
      )
    );
  };

  // ================= STATS =================
  const getAvgRating = (empId: number) => {
    const list = appointments.filter(
      (a) => a.employeeId === empId && a.rating
    );
    if (list.length === 0) return 0;
    return (
      list.reduce((sum, a) => sum + (a.rating || 0), 0) /
      list.length
    ).toFixed(1);
  };

  const totalRevenue = appointments.reduce((sum, a) => {
    const s = services.find((x) => x.id === a.serviceId);
    return sum + (s?.price || 0);
  }, 0);

  const revenueByEmployee = employees.map((e) => {
    const list = appointments.filter((a) => a.employeeId === e.id);
    const total = list.reduce((sum, a) => {
      const s = services.find((x) => x.id === a.serviceId);
      return sum + (s?.price || 0);
    }, 0);

    return { name: e.name, total };
  });

  const statsByDate: any = {};
  appointments.forEach((a) => {
    const date = a.time.split(" ")[0];
    statsByDate[date] = (statsByDate[date] || 0) + 1;
  });

  // ================= TABLE =================
  const employeeColumns: ColumnsType<Employee> = [
    { title: "Tên", dataIndex: "name" },
    { title: "Max/ngày", dataIndex: "maxPerDay" },
    {
      title: "Giờ làm",
      render: (r) => `${r.workStart} - ${r.workEnd}`,
    },
    {
      title: "Rating",
      render: (r) => getAvgRating(r.id),
    },
    {
      title: "Xóa",
      render: (r) => (
        <Button danger onClick={() => deleteEmployee(r.id)}>
          Xóa
        </Button>
      ),
    },
  ];

  const serviceColumns: ColumnsType<Service> = [
    { title: "Tên", dataIndex: "name" },
    { title: "Giá", dataIndex: "price" },
    { title: "Phút", dataIndex: "duration" },
    {
      title: "Xóa",
      render: (r) => (
        <Button danger onClick={() => deleteService(r.id)}>
          Xóa
        </Button>
      ),
    },
  ];

  const appointmentColumns: ColumnsType<Appointment> = [
    {
      title: "Nhân viên",
      render: (r) =>
        employees.find((e) => e.id === r.employeeId)?.name,
    },
    {
      title: "Dịch vụ",
      render: (r) =>
        services.find((s) => s.id === r.serviceId)?.name,
    },
    { title: "Thời gian", dataIndex: "time" },
    {
      title: "Trạng thái",
      render: (r) => (
        <Tag color={r.status === "Hủy" ? "red" : "blue"}>
          {r.status}
        </Tag>
      ),
    },
    {
      title: "Đánh giá",
      render: (r) =>
        r.status === "Hoàn thành" ? (
          <Rate
            value={r.rating}
            onChange={(v) => addRating(r.id, v)}
          />
        ) : (
          "Chưa hoàn thành"
        ),
    },
    {
      title: "Phản hồi",
      render: (r) => (
        <Input
          placeholder="Phản hồi..."
          value={r.feedback}
          onChange={(e) =>
            addFeedback(r.id, e.target.value)
          }
        />
      ),
    },
    {
      title: "Hành động",
      render: (r) => (
        <>
          <Button onClick={() => updateStatus(r.id, "Xác nhận")}>
            Xác nhận
          </Button>
          <Button onClick={() => updateStatus(r.id, "Hoàn thành")}>
            Hoàn thành
          </Button>
          <Button danger onClick={() => updateStatus(r.id, "Hủy")}>
            Hủy
          </Button>
        </>
      ),
    },
  ];

  const filteredAppointments = filterEmp
    ? appointments.filter((a) => a.employeeId === filterEmp)
    : appointments;

  return (
    <Layout style={{ padding: 20 }}>
      <Content>
        <Tabs defaultActiveKey="1">
          <Tabs.TabPane key="1" tab="Nhân viên">
            <Form layout="inline" onFinish={addEmployee}>
              <Form.Item name="name" rules={[{ required: true }]}>
                <Input placeholder="Tên" />
              </Form.Item>
              <Form.Item name="maxPerDay" rules={[{ required: true }]}>
                <Input type="number" placeholder="Max/ngày" />
              </Form.Item>
              <Form.Item name="work" rules={[{ required: true }]}>
                <TimePicker.RangePicker />
              </Form.Item>
              <Button type="primary" htmlType="submit">
                Thêm
              </Button>
            </Form>
            <Table dataSource={employees} columns={employeeColumns} rowKey="id" bordered />
          </Tabs.TabPane>

          <Tabs.TabPane key="2" tab="Dịch vụ">
            <Form layout="inline" onFinish={addService}>
              <Form.Item name="name" rules={[{ required: true }]}>
                <Input placeholder="Tên" />
              </Form.Item>
              <Form.Item name="price">
                <Input type="number" placeholder="Giá" />
              </Form.Item>
              <Form.Item name="duration">
                <Input type="number" placeholder="Phút" />
              </Form.Item>
              <Button type="primary" htmlType="submit">
                Thêm
              </Button>
            </Form>
            <Table dataSource={services} columns={serviceColumns} rowKey="id" bordered />
          </Tabs.TabPane>

          <Tabs.TabPane key="3" tab="Lịch hẹn">
            <Form layout="inline" onFinish={addAppointment}>
              <Form.Item name="employeeId" rules={[{ required: true }]}>
                <Select
                  placeholder="Nhân viên"
                  style={{ width: 150 }}
                  options={employees.map((e) => ({
                    label: e.name,
                    value: e.id,
                  }))}
                />
              </Form.Item>

              <Form.Item name="serviceId" rules={[{ required: true }]}>
                <Select
                  placeholder="Dịch vụ"
                  style={{ width: 150 }}
                  options={services.map((s) => ({
                    label: s.name,
                    value: s.id,
                  }))}
                />
              </Form.Item>

              <Form.Item name="time" rules={[{ required: true }]}>
                <DatePicker showTime />
              </Form.Item>

              <Button type="primary" htmlType="submit">
                Đặt lịch
              </Button>
            </Form>

            <Select
              placeholder="Lọc nhân viên"
              style={{ width: 200, margin: "10px 0" }}
              onChange={(val) => setFilterEmp(val)}
              allowClear
              options={employees.map((e) => ({
                label: e.name,
                value: e.id,
              }))}
            />

            <Table dataSource={filteredAppointments} columns={appointmentColumns} rowKey="id" bordered />
          </Tabs.TabPane>

          <Tabs.TabPane key="4" tab="Thống kê">
            <h3>Tổng lịch: {appointments.length}</h3>
            <h3>Doanh thu: {totalRevenue}</h3>

            <h3>Doanh thu theo nhân viên:</h3>
            {revenueByEmployee.map((r) => (
              <div key={r.name}>
                {r.name}: {r.total}
              </div>
            ))}

            <h3>Lịch theo ngày:</h3>
            {Object.entries(statsByDate).map(([d, c]) => (
              <div key={d}>
                {d}: {c} lịch
              </div>
            ))}
          </Tabs.TabPane>
        </Tabs>
      </Content>
    </Layout>
  );
};

export default App;