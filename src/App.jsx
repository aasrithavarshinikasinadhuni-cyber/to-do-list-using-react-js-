import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { TodoProvider } from './context/TodoContextValue';
import TodoPage from './page/Todopage';
import QuotesPage from './page/QuotesCard';
import HistoryPage from './page/HistoryPage';

function App() {
  return (
    <TodoProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TodoPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/quotes" element={<QuotesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer position="top-right" autoClose={2000} />
      </BrowserRouter>
    </TodoProvider>
  );
}

export default App;
