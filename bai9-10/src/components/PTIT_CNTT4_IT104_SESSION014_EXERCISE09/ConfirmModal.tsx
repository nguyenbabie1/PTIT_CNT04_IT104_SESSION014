import React from 'react';
import './TodoApp.css'; // Nếu style chung modal nằm trong đây

interface Props {
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmModal: React.FC<Props> = ({ onConfirm, onCancel }) => {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <p>Bạn có chắc muốn xóa công việc này?</p>
        <button onClick={onConfirm}>Xóa</button>
        <button onClick={onCancel}>Hủy</button>
      </div>
    </div>
  );
};

export default ConfirmModal;
