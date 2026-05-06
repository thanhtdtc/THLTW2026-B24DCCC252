import React, { useContext } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Card, Tag, Typography, Button } from 'antd';
import { TaskContext } from '../TaskContext';
import { TaskStatus } from '../types';

const { Title, Text } = Typography;
const COLUMNS: TaskStatus[] = ['Cần làm', 'Đang làm', 'Hoàn thành'];

const KanbanBoard: React.FC = () => {
  const context = useContext(TaskContext);
  if (!context) return null;
  const { tasks, setTasks, openModal } = context;

  // Xử lý logic khi người dùng thả chuột
  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const { source, destination, draggableId } = result;

    // Nếu kéo sang cột khác thì cập nhật trạng thái
    if (source.droppableId !== destination.droppableId) {
      setTasks(prev => prev.map(t => 
        t.id === draggableId ? { ...t, status: destination.droppableId as TaskStatus } : t
      ));
    }
  };

  return (
    <div style={{ marginTop: 20 }}>
      <Button type="primary" onClick={() => openModal()} style={{ marginBottom: 20 }}>+ Thêm công việc</Button>
      
      <DragDropContext onDragEnd={onDragEnd}>
        <div style={{ display: 'flex', gap: 24, overflowX: 'auto', paddingBottom: 20 }}>
          {COLUMNS.map(colStatus => {
            const colTasks = tasks.filter(t => t.status === colStatus);
            
            return (
              <div key={colStatus} style={{ flex: 1, minWidth: 320, background: '#f4f5f7', padding: 16, borderRadius: 12 }}>
                <Title level={4} style={{ textAlign: 'center', marginBottom: 16, color: '#333' }}>{colStatus}</Title>
                
                <Droppable droppableId={colStatus}>
                  {(provided) => (
                    <div ref={provided.innerRef} {...provided.droppableProps} style={{ minHeight: 400 }}>
                      {colTasks.map((task, index) => (
                        <Draggable key={task.id} draggableId={task.id} index={index}>
                          {(provided) => (
                            <div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps} style={{ marginBottom: 12, ...provided.draggableProps.style }}>
                              <Card 
                                size="small" 
                                hoverable 
                                onClick={() => openModal(task)}
                                style={{ borderRadius: 8, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
                              >
                                <Text strong style={{ fontSize: 16 }}>{task.name}</Text>
                                <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between' }}>
                                  <Tag color={task.priority === 'Cao' ? 'red' : task.priority === 'Trung bình' ? 'orange' : 'green'}>{task.priority}</Tag>
                                  <Text type="secondary" style={{ fontSize: 12 }}>⏳ {task.deadline}</Text>
                                </div>
                              </Card>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            );
          })}
        </div>
      </DragDropContext>
    </div>
  );
};
export default KanbanBoard;