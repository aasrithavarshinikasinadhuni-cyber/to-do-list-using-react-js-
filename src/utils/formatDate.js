export function formatDateTime(value) {
  if (!value) {
    return '';
  }

  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

// dueDate is stored as "YYYY-MM-DD" from a date input; read it as a local date.
function parseDueDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

// dueTime is stored as "HH:MM" from a time input.
function formatDueTime(value) {
  const [hours, minutes] = value.split(':').map(Number);
  return new Intl.DateTimeFormat('en-IN', { timeStyle: 'short' }).format(
    new Date(2000, 0, 1, hours, minutes)
  );
}

export function formatDueDate(value, time = '') {
  if (!value) {
    return '';
  }

  const date = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium' }).format(parseDueDate(value));
  return time ? `${date}, ${formatDueTime(time)}` : date;
}

// Text for the badge, e.g. "Due 5 Dec 2026, 5:00 pm", "Due today, 5:00 pm", "Overdue 28 Nov 2026".
export function getDueLabel(todo, status) {
  if (status === 'today') {
    return todo.dueTime ? `Due today, ${formatDueTime(todo.dueTime)}` : 'Due today';
  }

  const prefix = status === 'overdue' ? 'Overdue' : 'Due';
  return `${prefix} ${formatDueDate(todo.dueDate, todo.dueTime)}`;
}

// Returns 'overdue', 'today' or 'upcoming' for an unfinished task with a due date.
// Without a time, a task only becomes overdue once its due day has passed.
export function getDueStatus(todo) {
  if (!todo.dueDate || todo.completed) {
    return 'upcoming';
  }

  const now = new Date();
  const dueDay = parseDueDate(todo.dueDate);
  const deadline = new Date(dueDay);

  if (todo.dueTime) {
    const [hours, minutes] = todo.dueTime.split(':').map(Number);
    deadline.setHours(hours, minutes);
  } else {
    deadline.setDate(deadline.getDate() + 1);
  }

  if (now >= deadline) {
    return 'overdue';
  }

  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  return dueDay.getTime() === today.getTime() ? 'today' : 'upcoming';
}
