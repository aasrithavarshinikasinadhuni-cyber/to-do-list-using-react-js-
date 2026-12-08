import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider } from './context/AuthContextValue';
import { TodoProvider } from './context/TodoContextValue';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './page/Login';
import Profile from './page/Profile';
import TodoPage from './page/Todopage';
import QuotesPage from './page/QuotesCard';
import QuoteSplash from './page/QuoteSplash';
import HistoryPage from './page/HistoryPage';

function App() {
  return (
    <AuthProvider>
      <ToastContainer position="top-right" autoClose={2000} />
      <TodoProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<ProtectedRoute><TodoPage /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/history" element={<ProtectedRoute><HistoryPage /></ProtectedRoute>} />
            <Route path="/welcome" element={<ProtectedRoute><QuoteSplash /></ProtectedRoute>} />
            <Route path="/quotes" element={<ProtectedRoute><QuotesPage /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </TodoProvider>
    </AuthProvider>
  );
}

export default App;
