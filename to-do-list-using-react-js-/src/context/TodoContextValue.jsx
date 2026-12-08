/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { AuthContext } from './AuthContextValue';

export const TodoContext = createContext(null);

// Each account keeps its own tasks and history, saved under its email.
const getStorageKey = (user) => (user?.email ? `todo-data:${user.email.toLowerCase()}` : null);

function readSavedData(storageKey) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return {
      todos: Array.isArray(saved?.todos) ? saved.todos : [],
      history: Array.isArray(saved?.history) ? saved.history : [],
    };
  } catch {
    return { todos: [], history: [] };
  }
}

// Remounts the store whenever the signed-in account changes, so one account's
// list is never shown to another.
export function TodoProvider({ children }) {
  const { user } = useContext(AuthContext);
  const storageKey = getStorageKey(user);

  return (
    <TodoStore key={storageKey ?? 'signed-out'} storageKey={storageKey}>
      {children}
    </TodoStore>
  );
}

function TodoStore({ children, storageKey }) {
  const [savedData] = useState(() => (storageKey ? readSavedData(storageKey) : { todos: [], history: [] }));
  const [todos, setTodos] = useState(savedData.todos);
  const [task, setTask] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('');
  const [history, setHistory] = useState(savedData.history);

  useEffect(() => {
    if (storageKey) {
      localStorage.setItem(storageKey, JSON.stringify({ todos, history }));
    }
  }, [storageKey, todos, history]);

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
        createdAt: new Date().toISOString(),
        dueDate,
        dueTime: dueDate ? dueTime : '',
      },
      ...currentTodos,
    ]);
    setTask('');
    setDueDate('');
    setDueTime('');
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

  const editTodo = (id, newText, newDueDate = '', newDueTime = '') => {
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
      currentTodos.map((todo) => (todo.id === id ? { ...todo, text: trimmedValue, dueDate: newDueDate, dueTime: newDueDate ? newDueTime : '' } : todo))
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
    dueDate,
    setDueDate,
    dueTime,
    setDueTime,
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
