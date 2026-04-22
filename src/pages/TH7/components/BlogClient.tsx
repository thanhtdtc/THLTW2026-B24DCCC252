import React, { useContext, useState, useEffect } from 'react';
import { Card, Input, Tag, List, Typography, Button, Space, Divider, Row, Col } from 'antd';
import { UserOutlined, CalendarOutlined, EyeOutlined } from '@ant-design/icons';
import { BlogContext } from '../BlogContext';
import { useDebounce } from '../useDebounce';
import { Post } from '../data';

const { Title, Paragraph, Text } = Typography;

const BlogClient: React.FC = () => {
  const context = useContext(BlogContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [detailPostId, setDetailPostId] = useState<string | null>(null);

  const debouncedSearch = useDebounce(searchTerm, 300);

  // CÁCH SỬA LỖI: Đưa useEffect lên tầng cao nhất của component
  useEffect(() => {
    // Chỉ tăng view khi detailPostId có giá trị (tức là người dùng mở trang chi tiết)
    if (detailPostId && context) {
      context.incrementView(detailPostId);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [detailPostId]);

  if (!context) return null;
  const { posts, tags } = context;

  const publishedPosts = posts.filter(p => p.status === 'Published');
  const filteredPosts = publishedPosts.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(debouncedSearch.toLowerCase()) || 
                        p.summary.toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchTag = selectedTag ? p.tags.includes(selectedTag) : true;
    return matchSearch && matchTag;
  });

  // ==========================================
  // GIAO DIỆN 1: TRANG CHI TIẾT BÀI VIẾT
  // ==========================================
  if (detailPostId) {
    const post = posts.find(p => p.id === detailPostId);
    if (!post) return <p>Bài viết không tồn tại hoặc đã bị xóa.</p>;

    const relatedPosts = publishedPosts
      .filter(p => p.id !== post.id && p.tags.some(t => post.tags.includes(t)))
      .slice(0, 3);

    return (
      <div style={{ maxWidth: 900, margin: '0 auto', background: '#fff', padding: 24, borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <Button onClick={() => setDetailPostId(null)} style={{ marginBottom: 20 }}>← Quay lại trang chủ</Button>
        
        <Title level={1}>{post.title}</Title>
        
        <Space split={<Divider type="vertical" />} style={{ marginBottom: 24, color: '#888' }}>
          <span><UserOutlined /> Tác giả: {post.author}</span>
          <span><CalendarOutlined /> {post.date}</span>
          <span><EyeOutlined /> {post.views} lượt xem</span>
        </Space>
        
        <div style={{ marginBottom: 24 }}>
          {post.tags.map(t => (
            <Tag 
              color="cyan" 
              key={t} 
              style={{ cursor: 'pointer', padding: '4px 10px', fontSize: 14 }} 
              onClick={() => { setSelectedTag(t); setDetailPostId(null); }}
            >
              #{t}
            </Tag>
          ))}
        </div>

        <img src={post.image} alt={post.title} style={{ width: '100%', maxHeight: 450, objectFit: 'cover', borderRadius: 8, marginBottom: 24 }} />
        
        <div style={{ fontSize: 16, lineHeight: 1.8, color: '#333', whiteSpace: 'pre-wrap' }}>
          {post.content}
        </div>

        <Divider style={{ margin: '40px 0' }} />
        
        <Title level={3} style={{ marginBottom: 20 }}>Bài viết liên quan</Title>
        <Row gutter={[16, 16]}>
          {relatedPosts.length > 0 ? relatedPosts.map(rp => (
            <Col xs={24} sm={8} key={rp.id}>
              <Card 
                hoverable 
                onClick={() => setDetailPostId(rp.id)} 
                cover={<img alt="cover" src={rp.image} style={{ height: 140, objectFit: 'cover' }} />}
              >
                <Card.Meta title={rp.title} description={<Text ellipsis>{rp.summary}</Text>} />
              </Card>
            </Col>
          )) : <Text type="secondary">Không có bài viết liên quan.</Text>}
        </Row>
      </div>
    );
  }

  // ==========================================
  // GIAO DIỆN 2: TRANG CHỦ DANH SÁCH BÀI VIẾT
  // ==========================================
  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ background: '#f8f9fa', padding: 24, borderRadius: 12, marginBottom: 32, border: '1px solid #e9ecef' }}>
        <Row gutter={[24, 16]} align="middle">
          <Col xs={24} md={10}>
            <Input.Search 
              placeholder="Nhập từ khóa tìm kiếm (Tiêu đề, tóm tắt)..." 
              onChange={e => setSearchTerm(e.target.value)} 
              size="large"
              allowClear
            />
          </Col>
          <Col xs={24} md={14}>
            <Space wrap>
              <span style={{ fontWeight: 600, marginRight: 8 }}>Lọc theo thẻ: </span>
              <Tag.CheckableTag 
                checked={selectedTag === null} 
                onChange={() => setSelectedTag(null)}
                style={{ fontSize: 14, padding: '4px 12px', border: '1px solid #d9d9d9' }}
              >
                Tất cả
              </Tag.CheckableTag>
              {tags.map(t => (
                <Tag.CheckableTag 
                  key={t.id} 
                  checked={selectedTag === t.name} 
                  onChange={() => setSelectedTag(t.name)}
                  style={{ fontSize: 14, padding: '4px 12px', border: '1px solid #d9d9d9' }}
                >
                  {t.name}
                </Tag.CheckableTag>
              ))}
            </Space>
          </Col>
        </Row>
      </div>

      <List
        grid={{ gutter: 24, xs: 1, sm: 2, md: 3 }}
        pagination={{ pageSize: 9, position: 'bottom', showSizeChanger: false }}
        dataSource={filteredPosts}
        locale={{ emptyText: 'Không tìm thấy bài viết nào phù hợp với bộ lọc.' }}
        renderItem={(post: Post) => (
          <List.Item>
            <Card 
              hoverable 
              onClick={() => setDetailPostId(post.id)}
              cover={<img alt="cover" src={post.image} style={{ height: 220, objectFit: 'cover' }} />}
              style={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 12, overflow: 'hidden' }}
              bodyStyle={{ flexGrow: 1, display: 'flex', flexDirection: 'column', padding: 20 }}
            >
              <Card.Meta 
                title={<Title level={4} style={{ margin: 0 }} ellipsis={{ rows: 2 }}>{post.title}</Title>} 
                description={<Paragraph type="secondary" ellipsis={{ rows: 3 }} style={{ marginTop: 12, fontSize: 14 }}>{post.summary}</Paragraph>} 
              />
              
              <div style={{ flexGrow: 1 }} /> 

              <div style={{ marginTop: 16 }}>
                {post.tags.map(t => (
                  <Tag 
                    key={t} 
                    color="blue" 
                    style={{ cursor: 'pointer', marginBottom: 4 }}
                    onClick={(e) => {
                      e.stopPropagation(); 
                      setSelectedTag(t);
                    }}
                  >
                    #{t}
                  </Tag>
                ))}
              </div>

              <Divider style={{ margin: '16px 0' }} />
              
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#888', fontSize: 13 }}>
                <Space><UserOutlined /> {post.author}</Space>
                <Space><CalendarOutlined /> {post.date}</Space>
              </div>
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
};

export default BlogClient;