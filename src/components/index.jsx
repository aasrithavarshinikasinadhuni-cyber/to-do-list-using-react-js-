import { useContext } from "react";
import Button from "../atom/Button";
import { FaHistory } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { TodoContext } from "../context/TodoContextValue";
import Inputfield from "../atom/Inputfield";
import "../styles/todo.css";

function TodoForm() {
  const navigate = useNavigate();
  const { task, setTask, addTodo } = useContext(TodoContext);
  return (
    <form
      className="todo-form"
      onSubmit={(event) => {
        event.preventDefault();
        addTodo();
      }}
    >
      <Inputfield
        type="text"
        placeholder="Enter the task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <div className="button-group">
        <Button
          text="Save"
          type="submit"
          className="save-button"
        />

        <Link to="/history" className="Link-button">
          <Button
            text="History"
            icon={<FaHistory />}
            className="history-button"
          />
        </Link>
      </div>
    </form>
  );
}
export default TodoForm;