
export default function TaskList({ tasks, refresh }) {
  const del = async id => {
    await fetch(`http://localhost:5000/api/tasks/${id}`, { method: 'DELETE' });
    refresh();
  };

  return (
    <ul>
      {tasks.map(t => (
        <li key={t._id}>
          {t.title}
          <button onClick={() => del(t._id)}>X</button>
        </li>
      ))}
    </ul>
  );
}
