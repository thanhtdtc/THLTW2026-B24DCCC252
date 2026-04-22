export interface Tag { id: string; name: string; }
export interface Post {
  id: string; title: string; slug: string; summary: string;
  content: string; image: string; date: string; author: string;
  tags: string[]; status: 'Draft' | 'Published'; views: number;
}

export const initialTags: Tag[] = [
  { id: 't1', name: 'React' }, { id: 't2', name: 'TypeScript' }, { id: 't3', name: 'LifeStyle' }
];

// Tạo 10 bài viết mẫu để test phân trang (9 bài/trang)
export const initialPosts: Post[] = Array.from({ length: 10 }).map((_, i) => ({
  id: `p${i + 1}`,
  title: `Bài viết mẫu số ${i + 1} về lập trình`,
  slug: `bai-viet-mau-${i + 1}`,
  summary: `Tóm tắt nội dung bài viết số ${i + 1}...`,
  content: `### Tiêu đề phụ \nĐây là nội dung chi tiết của bài viết ${i + 1}. Trong thực tế phần này sẽ render Markdown.`,
  image: `https://picsum.photos/400/200?random=${i}`,
  date: new Date().toISOString().split('T')[0],
  author: 'Nguyễn Văn A',
  tags: i % 2 === 0 ? ['React'] : ['TypeScript', 'LifeStyle'],
  status: i === 9 ? 'Draft' : 'Published', // Bài 10 để nháp
  views: Math.floor(Math.random() * 100)
}));