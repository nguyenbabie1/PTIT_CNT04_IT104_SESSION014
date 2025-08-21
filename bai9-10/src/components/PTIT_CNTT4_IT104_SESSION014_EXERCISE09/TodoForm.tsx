import React, { useState } from 'react';

interface Props {
  addTask: (name: string) => void;
}

const TodoForm: React.FC<Props> = ({ addTask }) => {
  const [input, setInput] = useState('');

  const handleAdd = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    addTask(trimmed);
    setInput('');
  };

  return (
    <div className="add-task">
      <input
        type="text"
        id="taskInput"
        placeholder="Nhập tên công việc"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && handleAdd()}
      />
      <button onClick={handleAdd}>Thêm</button>
    </div>
  );
};

export default TodoForm;
