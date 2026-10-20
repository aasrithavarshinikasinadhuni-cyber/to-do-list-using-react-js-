import {
  useNavigate
} from "react-router-dom";

import Button from "../atom/Button";
import TodoList from "../components/TodoList";
import TodoForm from "../components/index";

import "../styles/todo.css";

function TodoPage() {
  const navigate = useNavigate();

  return (
    <main className="container">
      <div className="Todo">
        <h1>To-do-list</h1>
      </div>
      <div className="form-container">
        <TodoForm />
      </div>

      <TodoList />
    </main>
  );
}

export default TodoPage;