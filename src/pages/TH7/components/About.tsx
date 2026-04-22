import React from 'react';
import { Card, Avatar, Typography, Space, Tag, Divider, Row, Col, Progress, Button } from 'antd';
import { UserOutlined, GithubOutlined, LinkedinOutlined, MailOutlined, EnvironmentOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const About: React.FC = () => {
  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', paddingTop: 20 }}>
      <Row gutter={[32, 32]}>
        {/* Cột trái: Thông tin cá nhân cơ bản & Mạng xã hội */}
        <Col xs={24} md={8}>
          <Card style={{ textAlign: 'center', borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <Avatar 
              size={160} 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
              style={{ border: '4px solid #e6f7ff', marginBottom: 16, backgroundColor: '#f0f2f5' }} 
            />
            <Title level={3} style={{ marginBottom: 4 }}>Nguyễn Văn A</Title>
            <Text type="secondary" style={{ fontSize: 16 }}>Sinh viên CNTT / Web Developer</Text>
            
            <div style={{ marginTop: 24, textAlign: 'left', fontSize: 15 }}>
              <p style={{ marginBottom: 12 }}><EnvironmentOutlined style={{ marginRight: 8 }} /> Hà Nội, Việt Nam</p>
              <p style={{ marginBottom: 12 }}><MailOutlined style={{ marginRight: 8 }} /> contact@example.com</p>
            </div>

            <Divider />

            <Space size="middle">
              <Button type="primary" shape="circle" icon={<GithubOutlined />} href="https://github.com" target="_blank" size="large" style={{ background: '#333' }} />
              <Button type="primary" shape="circle" icon={<LinkedinOutlined />} href="https://linkedin.com" target="_blank" size="large" style={{ background: '#0077b5' }} />
              <Button type="primary" shape="circle" icon={<MailOutlined />} href="mailto:contact@example.com" size="large" style={{ background: '#cf1322' }} />
            </Space>
          </Card>
        </Col>

        {/* Cột phải: Tiểu sử và Kỹ năng chi tiết */}
        <Col xs={24} md={16}>
          <Card style={{ borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)', height: '100%' }}>
            
            {/* Phần 1: Tiểu sử */}
            <Title level={4} style={{ color: '#1890ff' }}>Về bản thân (Tiểu sử)</Title>
            <Paragraph style={{ fontSize: 16, lineHeight: 1.8, textAlign: 'justify' }}>
              Xin chào! Mình là sinh viên ngành Công nghệ thông tin, chuyên ngành Công nghệ phần mềm tại Học viện Công nghệ Bưu chính Viễn thông (PTIT). Mình có niềm đam mê đặc biệt với lĩnh vực Web Development và luôn thích thú trong việc xây dựng các ứng dụng có hiệu năng cao cùng trải nghiệm người dùng tối ưu.
            </Paragraph>
            <Paragraph style={{ fontSize: 16, lineHeight: 1.8, textAlign: 'justify' }}>
              Blog cá nhân này được lập ra như một không gian kỹ thuật số để mình ghi chép lại hành trình học tập, chia sẻ các kiến thức về lập trình, cũng như lưu trữ lại những kinh nghiệm thực tế khi làm việc với các đồ án và dự án cá nhân.
            </Paragraph>

            <Divider />

            {/* Phần 2: Kỹ năng */}
            <Title level={4} style={{ color: '#1890ff', marginBottom: 20 }}>Kỹ năng chuyên môn</Title>
            <Row gutter={[32, 16]}>
              <Col span={12}>
                <Text strong>ReactJS (Ant Design, Redux)</Text>
                <Progress percent={85} strokeColor="#61dafb" />
              </Col>
              <Col span={12}>
                <Text strong>HTML / CSS / Tailwind</Text>
                <Progress percent={90} strokeColor="#38bdf8" />
              </Col>
              <Col span={12}>
                <Text strong>JavaScript / TypeScript</Text>
                <Progress percent={80} strokeColor="#3178c6" />
              </Col>
              <Col span={12}>
                <Text strong>Java (OOP) / Python</Text>
                <Progress percent={75} strokeColor="#e34c26" />
              </Col>
            </Row>

            {/* Phần 3: Công cụ quan tâm */}
            <Title level={5} style={{ marginTop: 28, marginBottom: 12 }}>Công cụ & Lĩnh vực quan tâm khác:</Title>
            <Space wrap>
              <Tag color="cyan" style={{ padding: '4px 10px', fontSize: 14 }}>Cybersecurity</Tag>
              <Tag color="blue" style={{ padding: '4px 10px', fontSize: 14 }}>Nmap / Kali Linux</Tag>
              <Tag color="purple" style={{ padding: '4px 10px', fontSize: 14 }}>Data Analysis</Tag>
              <Tag color="orange" style={{ padding: '4px 10px', fontSize: 14 }}>Git / GitHub</Tag>
            </Space>
            
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default About;