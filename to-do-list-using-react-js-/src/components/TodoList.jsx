import TodoItem from "./TodoIem";
import { useContext } from "react";
import { FaClipboardList } from "react-icons/fa";
import { TodoContext } from "../context/TodoContextValue";

function TodoList() {
  const { todos } = useContext(TodoContext);

  if (todos.length === 0) {
    return (
      <div className="todo-empty">
        <FaClipboardList />
        <p>No tasks yet. Add one above to get started.</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

export default TodoList;
