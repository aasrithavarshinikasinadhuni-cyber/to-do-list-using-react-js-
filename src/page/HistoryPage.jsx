import { useContext, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaHistory, FaSearch, FaTrash, FaUndo } from 'react-icons/fa';
import Button from '../atom/Button';
import Inputfield from '../atom/Inputfield';
import { TodoContext } from '../context/TodoContextValue';
import '../styles/history.css';
import { formatDateTime, formatDueDate } from '../utils/formatDate';

function HistoryPage() {
  const navigate = useNavigate();
  const { history, restoreTodo, permanentDelete } = useContext(TodoContext);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const completedCount = history.filter((todo) => todo.completed).length;
  const pendingCount = history.length - completedCount;

  const filteredHistory = useMemo(() => {
    const normalizedSearch = searchText.trim().toLowerCase();

    return history.filter((todo) => {
      const matchesSearch = todo.text.toLowerCase().includes(normalizedSearch);
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'completed' && todo.completed) ||
        (statusFilter === 'pending' && !todo.completed);

      return matchesSearch && matchesStatus;
    });
  }, [history, searchText, statusFilter]);

  const formatDeletedDate = (deletedAt) => {
    if (!deletedAt) {
      return 'Deleted recently';
    }

    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(deletedAt));
  };

  return (
    <main className="history-page">
      <section className="history-header">
        <Button
          icon={<FaArrowLeft />}
          text="Back"
          onClick={() => navigate('/')}
          className="back-button"
        />

        <div className="history-title">
          <span className="history-icon">
            <FaHistory />
          </span>

          <div>
            <h1>History</h1>
            <p>Restore deleted tasks or remove them permanently.</p>
          </div>
        </div>
      </section>

      <section className="history-summary">
        <div>
          <span>Total deleted</span>
          <strong>{history.length}</strong>
        </div>

        <div>
          <span>Completed</span>
          <strong>{completedCount}</strong>
        </div>

        <div>
          <span>Pending</span>
          <strong>{pendingCount}</strong>
        </div>
      </section>

      {history.length === 0 ? (
        <section className="history-empty">
          <FaHistory />
          <h2>No deleted tasks yet</h2>
          <p>Deleted tasks will appear here so you can restore them later.</p>
        </section>
      ) : (
        <>
          <section className="history-toolbar">
            <div className="history-search">
              <FaSearch />
              <Inputfield
                placeholder="Search deleted tasks"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
              />
            </div>

            <div className="history-filters" aria-label="Filter history tasks">
              <button
                type="button"
                className={statusFilter === 'all' ? 'active' : ''}
                onClick={() => setStatusFilter('all')}
              >
                All
              </button>
              <button
                type="button"
                className={statusFilter === 'completed' ? 'active' : ''}
                onClick={() => setStatusFilter('completed')}
              >
                Completed
              </button>
              <button
                type="button"
                className={statusFilter === 'pending' ? 'active' : ''}
                onClick={() => setStatusFilter('pending')}
              >
                Pending
              </button>
            </div>
          </section>

          {filteredHistory.length === 0 ? (
            <section className="history-empty compact">
              <FaSearch />
              <h2>No matching tasks</h2>
              <p>Try another search or filter.</p>
            </section>
          ) : (
            <ul className="history-list">
              {filteredHistory.map((todo) => (
                <li key={todo.id} className="history-item">
                  <div className="history-task">
                    <span className={todo.completed ? 'history-task-text completed' : 'history-task-text'}>
                      {todo.text}
                    </span>

                    <div className="history-meta">
                      <span className={todo.completed ? 'status completed' : 'status pending'}>
                        {todo.completed ? 'Completed' : 'Pending'}
                      </span>
                      <span>{formatDeletedDate(todo.deletedAt)}</span>
                      {todo.createdAt && <span>Saved {formatDateTime(todo.createdAt)}</span>}
                      {todo.dueDate && <span>Due {formatDueDate(todo.dueDate, todo.dueTime)}</span>}
                    </div>
                  </div>
                  <div className="history-actions">
                    <Button
                      icon={<FaUndo />}
                      title="Restore"
                      onClick={() => restoreTodo(todo)}
                      className="restore-button"
                    />
                    <Button
                      icon={<FaTrash />}
                      title="Delete permanently"
                      onClick={() => permanentDelete(todo.id)}
                      className="permanent-delete-button"
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </main>
  );
}
export default HistoryPage;