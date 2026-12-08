import { useContext, useState } from "react";
import { FaEdit, FaTrash, FaCheck, FaTimes, FaRegClock, FaRegCalendarAlt } from "react-icons/fa";
import { TodoContext } from "../context/TodoContextValue";
import Checkbox from "../atom/Checkbox";
import Button from "../atom/Button";
import { formatDateTime, getDueLabel, getDueStatus } from "../utils/formatDate";
import "../styles/todo.css";

function TodoItem({ todo }) {
  const { deleteTodo, editTodo, toggleComplete } = useContext(TodoContext);
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(todo.text);
  const [editedDueDate, setEditedDueDate] = useState(todo.dueDate || "");
  const [editedDueTime, setEditedDueTime] = useState(todo.dueTime || "");
  const dueStatus = getDueStatus(todo);

  const handleStartEdit = () => {
    setEditedText(todo.text);
    setEditedDueDate(todo.dueDate || "");
    setEditedDueTime(todo.dueTime || "");
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    const updated = editTodo(todo.id, editedText, editedDueDate, editedDueTime);
    if (updated) {
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditedText(todo.text);
    setIsEditing(false);
  };

  return (
    <li className={isEditing ? "todo-item editing" : "todo-item"}>
      <label>
        <Checkbox
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
          style={{cursor: "pointer"}}
        />

        {isEditing ? (
          <div className="todo-edit-fields">
          <input
            type="text"
            value={editedText}
            onChange={(event) => setEditedText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                handleSaveEdit();
              }
              if (event.key === "Escape") {
                handleCancelEdit();
              }
            }}
            className="todo-edit-input"
            autoFocus
          />
          <div className="todo-edit-due">
          <input
            type="date"
            value={editedDueDate}
            onChange={(event) => setEditedDueDate(event.target.value)}
            className="todo-edit-input todo-edit-date"
            title="Due date"
          />
          <input
            type="time"
            value={editedDueTime}
            onChange={(event) => setEditedDueTime(event.target.value)}
            className="todo-edit-input todo-edit-time"
            title={editedDueDate ? "Due time" : "Pick a due date first"}
            disabled={!editedDueDate}
          />
          </div>
          </div>
        ) : (
          <div className="todo-content">
            <span className={todo.completed ? "todo-text completed" : "todo-text"}>
              {todo.text}
            </span>
            <div className="todo-meta">
              {todo.dueDate && (
                <span className={`due-badge ${dueStatus}`}>
                  <FaRegCalendarAlt />
                  {getDueLabel(todo, dueStatus)}
                </span>
              )}
              {todo.createdAt && (
                <span className="todo-due">
                  <FaRegClock />
                  Saved on {formatDateTime(todo.createdAt)}
                </span>
              )}
            </div>
          </div>
        )}
      </label>

      <div className="todo-buttons">
        {isEditing ? (
          <>
            <Button
              icon={<FaCheck />}
              title="Save"
              onClick={handleSaveEdit}
              className="save-edit-button"
            />

            <Button
              icon={<FaTimes />}
              title="Cancel"
              onClick={handleCancelEdit}
              className="cancel-edit-button"
            />
          </>
        ) : (
          <>
            <Button
              icon={<FaEdit />}
              title="Edit"
              onClick={handleStartEdit}
              className="edit-button"
            />

            <Button
              icon={<FaTrash />}
              title="Delete"
              onClick={() => deleteTodo(todo.id)}
              className="delete-button"
            />
          </>
        )}
      </div>
    </li>
  );
}
export default TodoItem;