import React, { createContext, useState, ReactNode } from 'react';
import { Post, Tag, initialPosts, initialTags } from './data';

interface BlogContextType {
  posts: Post[]; setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  tags: Tag[]; setTags: React.Dispatch<React.SetStateAction<Tag[]>>;
  incrementView: (id: string) => void;
}

export const BlogContext = createContext<BlogContextType | undefined>(undefined);

export const BlogProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [tags, setTags] = useState<Tag[]>(initialTags);

  // Tự động tăng view
  const incrementView = (id: string) => {
    setPosts(prev => prev.map(p => p.id === id ? { ...p, views: p.views + 1 } : p));
  };

  return (
    <BlogContext.Provider value={{ posts, setPosts, tags, setTags, incrementView }}>
      {children}
    </BlogContext.Provider>
  );
};