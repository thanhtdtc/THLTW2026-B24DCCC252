import React from 'react';
import { Tabs } from 'antd';
import { BlogProvider } from './BlogContext';
import BlogClient from './components/BlogClient';
import About from './components/About';
import PostAdmin from './components/PostAdmin';
import TagAdmin from './components/TagAdmin';

const BlogApp: React.FC = () => {
  return (
    <BlogProvider>
      <div style={{ padding: 24, background: '#fff', minHeight: '100vh' }}>
        <h1 style={{ textAlign: 'center', marginBottom: 24 }}>Hệ thống Blog Cá Nhân</h1>
        <Tabs defaultActiveKey="1" centered>
          <Tabs.TabPane tab="1. Trang chủ Blog" key="1"><BlogClient /></Tabs.TabPane>
          <Tabs.TabPane tab="2. Giới thiệu" key="2"><About /></Tabs.TabPane>
          <Tabs.TabPane tab="3. Quản lý Bài viết" key="3"><PostAdmin /></Tabs.TabPane>
          <Tabs.TabPane tab="4. Quản lý Thẻ (Tag)" key="4"><TagAdmin /></Tabs.TabPane>
        </Tabs>
      </div>
    </BlogProvider>
  );
};

export default BlogApp;