
import { useState } from 'react';

export default function AddTaskForm({ refresh }) {
  const [title, setTitle] = useState('');

  const submit = async e => {
    e.preventDefault();
    await fetch('http://localhost:5000/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });
    setTitle('');
    refresh();
  };

  return (
    <form onSubmit={submit}>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Task title" required />
      <button>Add</button>
    </form>
  );
}
