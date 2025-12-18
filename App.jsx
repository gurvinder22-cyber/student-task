
import { useEffect, useState } from 'react';
import TaskList from './components/TaskList';
import AddTaskForm from './components/AddTaskForm';

function App() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await fetch('http://localhost:5000/api/tasks');
    setTasks(await res.json());
  };

  useEffect(() => { fetchTasks(); }, []);

  return (
    <div>
      <h1>Student Task Manager</h1>
      <AddTaskForm refresh={fetchTasks} />
      <TaskList tasks={tasks} refresh={fetchTasks} />
    </div>
  );
}

export default App;
