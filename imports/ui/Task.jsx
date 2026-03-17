import React from "react";
import { Link } from "react-router";


export const Task = ({ task, onCheckboxClick, onDeleteClick }) => {
  return (
    <li className="task-item">
      <label className="task-check">
        <input
          type="checkbox"
          checked={!!task.isChecked}
          onClick={() => onCheckboxClick(task)}
          readOnly
        />
        <span className="custom-checkbox"></span>
        <span className="task-text">{task.text}</span>
      </label>

      <div>
        <Link to={`/tasks/${task._id}`} className="view-button" title="Visualizar">
          👁
        </Link>

        <button type="button" className="delete-button" onClick={() => onDeleteClick(task)}>
          ×
        </button>
      </div>
    </li>
  );
};
