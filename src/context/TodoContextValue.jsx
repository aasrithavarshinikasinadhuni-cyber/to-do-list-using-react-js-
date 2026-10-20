/* eslint-disable react-refresh/only-export-components */
import { createContext, useState } from 'react';
import { toast } from 'react-toastify';

export const TodoContext = createContext(null);

const starterTodos = [
  { id: 1, text: 'Plan daily tasks', completed: false },
  { id: 2, text: 'Review project status', completed: true },
];

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState(starterTodos);
  const [task, setTask] = useState('');
  const [history, setHistory] = useState([]);

  const isDuplicateTask = (text, exceptId) => {
    const normalizedText = text.trim().toLocaleLowerCase();
    return todos.some(
      (todo) => todo.id !== exceptId && todo.text.trim().toLocaleLowerCase() === normalizedText
    );
  };

  const addTodo = () => {
    const trimmedTask = task.trim();

    if (!trimmedTask) {
      toast.warning('Enter a task before saving.');
      return;
    }

    if (isDuplicateTask(trimmedTask)) {
      toast.warning('This task is already on your list.');
      return;
    }

    setTodos((currentTodos) => [
      {
        id: Date.now(),
        text: trimmedTask,
        completed: false,
      },
      ...currentTodos,
    ]);
    setTask('');
    toast.success('Task added successfully.');
  };

  const deleteTodo = (id) => {
    const selectedTodo = todos.find((todo) => todo.id === id);

    if (!selectedTodo) {
      return;
    }

    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
    setHistory((currentHistory) => [{ ...selectedTodo, deletedAt: new Date().toISOString() }, ...currentHistory]);
    toast.info('Task moved to history.');
  };

  const editTodo = (id, newText) => {
    const selectedTodo = todos.find((todo) => todo.id === id);

    if (!selectedTodo) {
      return false;
    }

    const trimmedValue = newText.trim();
    if (!trimmedValue) {
      toast.warning('Task cannot be empty.');
      return false;
    }

    if (isDuplicateTask(trimmedValue, id)) {
      toast.warning('This task is already on your list.');
      return false;
    }

    setTodos((currentTodos) =>
      currentTodos.map((todo) => (todo.id === id ? { ...todo, text: trimmedValue } : todo))
    );
    toast.success('Task updated.');
    return true;
  };

  const toggleComplete = (id) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const restoreTodo = (todo) => {
    if (isDuplicateTask(todo.text)) {
      toast.warning('This task is already on your list.');
      return;
    }

    setHistory((currentHistory) => currentHistory.filter((item) => item.id !== todo.id));
    setTodos((currentTodos) => [{ ...todo, completed: false }, ...currentTodos]);
    toast.success('Task restored from history.');
  };

  const permanentDelete = (id) => {
    setHistory((currentHistory) => currentHistory.filter((todo) => todo.id !== id));
    toast.success('Task permanently deleted.');
  };

  const value = {
    task,
    setTask,
    todos,
    history,
    addTodo,
    deleteTodo,
    editTodo,
    toggleComplete,
    restoreTodo,
    permanentDelete,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}
