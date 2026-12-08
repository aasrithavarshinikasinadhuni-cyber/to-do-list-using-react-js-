import { useContext } from "react";
import Button from "../atom/Button";
import { FaHistory, FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";
import { TodoContext } from "../context/TodoContextValue";
import Inputfield from "../atom/Inputfield";
import "../styles/todo.css";

function TodoForm() {
  const { task, setTask, dueDate, setDueDate, dueTime, setDueTime, addTodo } =
    useContext(TodoContext);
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
        placeholder="What do you need to do?"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <label className="due-date-field" title="Due date (optional)">
        <span>Due</span>
        <Inputfield
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="due-date-input"
        />
        <Inputfield
          type="time"
          value={dueTime}
          onChange={(e) => setDueTime(e.target.value)}
          className="due-time-input"
          disabled={!dueDate}
          title={dueDate ? "Due time (optional)" : "Pick a due date first"}
        />
      </label>

      <div className="button-group">
        <Button
          text="Save"
          icon={<FaPlus />}
          type="submit"
          className="save-button"
          height="44px"
        />

        <Link to="/history" className="Link-button">
          <Button
            text="History"
            icon={<FaHistory />}
            className="history-button"
            height="44px"
          />
        </Link>
      </div>
    </form>
  );
}
export default TodoForm;
