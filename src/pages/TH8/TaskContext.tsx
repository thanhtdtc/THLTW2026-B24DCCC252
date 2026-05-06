import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { Task } from './types';

interface TaskContextProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  isModalVisible: boolean;
  editingTask: Task | null;
  openModal: (task?: Task) => void;
  closeModal: () => void;
}

export const TaskContext = createContext<TaskContextProps | undefined>(undefined);

// ĐÂY CHÍNH LÀ TASK PROVIDER MÀ BẠN ĐANG TÌM:
export const TaskProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load dữ liệu từ localStorage khi khởi tạo
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('kanban_tasks');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Lưu xuống localStorage mỗi khi tasks thay đổi
  useEffect(() => {
    localStorage.setItem('kanban_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const openModal = (task?: Task) => {
    setEditingTask(task || null);
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setEditingTask(null);
    setIsModalVisible(false);
  };

  return (
    <TaskContext.Provider value={{ tasks, setTasks, isModalVisible, editingTask, openModal, closeModal }}>
      {children}
    </TaskContext.Provider>
  );
};