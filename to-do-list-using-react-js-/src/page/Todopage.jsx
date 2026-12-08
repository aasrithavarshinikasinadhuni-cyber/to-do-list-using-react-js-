import { useContext } from "react";
import TodoList from "../components/TodoList";
import TodoForm from "../components/index";
import ProfileMenu from "../components/ProfileMenu";
import { TodoContext } from "../context/TodoContextValue";
import "../styles/todo.css";
function TodoPage() {
  const { todos } = useContext(TodoContext);
  const completedCount = todos.filter((todo) => todo.completed).length;
  return (
    <main className="container">
      <section className="todo-card">
        <header className="todo-header">
          <div>
            <h1>To-do list</h1>
            <p className="todo-subtitle">
              {todos.length === 0
                ? "Nothing planned yet"
                : `${completedCount} of ${todos.length} tasks done`}
            </p>
          </div>
          <ProfileMenu />
        </header>
        <TodoForm />
        <TodoList />
      </section>
    </main>
  );
}
export default TodoPage;