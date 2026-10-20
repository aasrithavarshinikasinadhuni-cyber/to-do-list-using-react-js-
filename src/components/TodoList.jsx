import TodoItem from "./TodoIem";
import { useContext } from "react";
import { TodoContext } from "../context/TodoContextValue";

function TodoList() {
  const { todos } = useContext(TodoContext);

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
        />
      ))}
    </ul>
  );
}

export default TodoList;