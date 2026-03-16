import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { motion } from 'framer-motion';
import { MoreHorizontal, Calendar, MessageCircle, Paperclip } from 'lucide-react';
import './InteractiveBoard.css';

const initialData = {
  tasks: {
    'task-1': { id: 'task-1', content: 'Design landing page mockup', tag: 'Design', tagColor: '#8b5cf6', date: 'Oct 12', comments: 4, attachments: 2 },
    'task-2': { id: 'task-2', content: 'Implement Drag and Drop', tag: 'Engineering', tagColor: '#3b82f6', date: 'Oct 14', comments: 1, attachments: 0 },
    'task-3': { id: 'task-3', content: 'Write technical documentation', tag: 'Content', tagColor: '#10b981', date: 'Oct 15', comments: 0, attachments: 1 },
    'task-4': { id: 'task-4', content: 'Update brand guidelines', tag: 'Design', tagColor: '#8b5cf6', date: 'Oct 18', comments: 2, attachments: 3 },
  },
  columns: {
    'column-1': {
      id: 'column-1',
      title: 'To Do',
      taskIds: ['task-1', 'task-2'],
    },
    'column-2': {
      id: 'column-2',
      title: 'In Progress',
      taskIds: ['task-3'],
    },
    'column-3': {
      id: 'column-3',
      title: 'Done',
      taskIds: ['task-4'],
    },
  },
  columnOrder: ['column-1', 'column-2', 'column-3'],
};

export default function InteractiveBoard() {
  const [data, setData] = useState(initialData);

  const onDragEnd = result => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const start = data.columns[source.droppableId];
    const finish = data.columns[destination.droppableId];

    if (start === finish) {
      const newTaskIds = Array.from(start.taskIds);
      newTaskIds.splice(source.index, 1);
      newTaskIds.splice(destination.index, 0, draggableId);

      const newColumn = {
        ...start,
        taskIds: newTaskIds,
      };

      setData({
        ...data,
        columns: {
          ...data.columns,
          [newColumn.id]: newColumn,
        },
      });
      return;
    }

    // Moving from one list to another
    const startTaskIds = Array.from(start.taskIds);
    startTaskIds.splice(source.index, 1);
    const newStart = {
      ...start,
      taskIds: startTaskIds,
    };

    const finishTaskIds = Array.from(finish.taskIds);
    finishTaskIds.splice(destination.index, 0, draggableId);
    const newFinish = {
      ...finish,
      taskIds: finishTaskIds,
    };

    setData({
      ...data,
      columns: {
        ...data.columns,
        [newStart.id]: newStart,
        [newFinish.id]: newFinish,
      },
    });
  };

  return (
    <section className="demo-section" id="demo">
      <div className="container">
        <div className="demo-header">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Experience the <span className="text-secondary">workflow.</span>
          </motion.h2>
          <p className="section-subtitle">
            Try it yourself. Drag and drop the cards below to see how fluid and responsive your day-to-day work can feel.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="board-container"
        >
          <DragDropContext onDragEnd={onDragEnd}>
            <div className="board">
              {data.columnOrder.map(columnId => {
                const column = data.columns[columnId];
                const tasks = column.taskIds.map(taskId => data.tasks[taskId]);

                return (
                  <div key={column.id} className="board-column glass-panel">
                    <div className="column-header">
                      <h3 className="column-title">{column.title}</h3>
                      <span className="column-count">{tasks.length}</span>
                      <button className="column-action"><MoreHorizontal size={18} /></button>
                    </div>
                    
                    <Droppable droppableId={column.id}>
                      {(provided, snapshot) => (
                        <div
                          className={`task-list ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
                          ref={provided.innerRef}
                          {...provided.droppableProps}
                        >
                          {tasks.map((task, index) => (
                            <Draggable key={task.id} draggableId={task.id} index={index}>
                              {(provided, snapshot) => (
                                <div
                                  className={`task-card ${snapshot.isDragging ? 'is-dragging' : ''}`}
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  {...provided.dragHandleProps}
                                >
                                  <div className="task-badge" style={{ backgroundColor: `${task.tagColor}20`, color: task.tagColor }}>
                                    {task.tag}
                                  </div>
                                  <h4 className="task-content">{task.content}</h4>
                                  
                                  <div className="task-footer">
                                    <div className="task-date">
                                      <Calendar size={14} /> {task.date}
                                    </div>
                                    <div className="task-meta">
                                      {task.comments > 0 && (
                                        <span className="meta-item"><MessageCircle size={14} /> {task.comments}</span>
                                      )}
                                      {task.attachments > 0 && (
                                        <span className="meta-item"><Paperclip size={14} /> {task.attachments}</span>
                                      )}
                                    </div>
                                  </div>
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
        </motion.div>
      </div>
    </section>
  );
}
