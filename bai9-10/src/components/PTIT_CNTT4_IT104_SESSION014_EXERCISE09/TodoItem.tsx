import React from 'react';

interface Props {
  task: { name: string; completed: boolean };
  onToggle: () => void;
  onEdit: (newName: string) => void;
  onDelete: () => void;
}

const TodoItem: React.FC<Props> = ({ task, onToggle, onEdit, onDelete }) => {
  return (
    <li className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={onToggle}
      />
      <label>{task.name}</label>
      <div className="icons">
        <span className="edit" onClick={() => {
          const newName = prompt('Chỉnh sửa tên công việc:', task.name);
          if (newName && newName.trim()) onEdit(newName.trim());
        }}>
          &#9998;
        </span>
        <span className="delete" onClick={onDelete}>&#128465;</span>
      </div>
    </li>
  );
};

export default TodoItem;
