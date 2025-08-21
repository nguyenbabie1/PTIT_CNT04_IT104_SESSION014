import React, { useState, useEffect } from 'react';
import TodoForm from './TodoForm';
import TodoItem from './TodoItem';
import ConfirmModal from './ConfirmModal';
import './TodoApp.css';

interface Task {
  name: string;
  completed: boolean;
}

const TodoApp: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([
    { name: 'Code', completed: false },
    { name: 'Quét nhà', completed: false },
    { name: 'Giặt quần áo', completed: false },
    { name: 'Lau nhà', completed: false },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [delIndex, setDelIndex] = useState<number | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (name: string) => {
    setTasks([...tasks, { name, completed: false }]);
  };
  const toggleComplete = (i: number) => {
    const t = [...tasks];
    t[i].completed = !t[i].completed;
    setTasks(t);
  };
  const editTask = (i: number, newName: string) => {
    const t = [...tasks];
    t[i].name = newName;
    setTasks(t);
  };
  const confirmDelete = (i: number) => {
    setDelIndex(i);
    setShowModal(true);
  };
  const deleteTask = () => {
    if (delIndex !== null) {
      setTasks(tasks.filter((_, idx) => idx !== delIndex));
      setShowModal(false);
      setDelIndex(null);
    }
  };

  return (
    <div className="container">
      <h2>Danh sách công việc</h2>
      <TodoForm addTask={addTask} />
      <ul className="task-list">
        {tasks.map((task, idx) => (
          <TodoItem
            key={idx}
            task={task}
            onToggle={() => toggleComplete(idx)}
            onEdit={(newName) => editTask(idx, newName)}
            onDelete={() => confirmDelete(idx)}
          />
        ))}
      </ul>
      <div className="progress">
        Công việc đã hoàn thành: {tasks.filter(t => t.completed).length}/{tasks.length}
      </div>
      {showModal && (
        <ConfirmModal onConfirm={deleteTask} onCancel={() => setShowModal(false)} />
      )}
    </div>
  );
};

export default TodoApp;
