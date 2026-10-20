import { useContext, useState } from "react";
import { FaEdit, FaTrash, FaCheck, FaTimes } from "react-icons/fa";
import { TodoContext } from "../context/TodoContextValue";
import Checkbox from "../atom/Checkbox";
import Button from "../atom/Button";
import "../styles/todo.css";

function TodoItem({ todo }) {
  const { deleteTodo, editTodo, toggleComplete } = useContext(TodoContext);
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(todo.text);

  const handleStartEdit = () => {
    setEditedText(todo.text);
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    const updated = editTodo(todo.id, editedText);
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
        ) : (
          <span className={todo.completed ? "todo-text completed" : "todo-text"}>
            {todo.text}
          </span>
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