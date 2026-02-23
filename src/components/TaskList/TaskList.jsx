import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import Task from "../Task/Task";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");
  const [editTaskId, setEditTaskId] = useState(null);

//   // Загрузка из localStorage
//   useEffect(() => {
//     const savedTasks = localStorage.getItem("tasks");
//     if (savedTasks) {
//       setTasks(JSON.parse(savedTasks));
//     }
//   }, []);

//   // Сохранение в localStorage
//   useEffect(() => {
//     localStorage.setItem("tasks", JSON.stringify(tasks));
//   }, [tasks]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!taskInput.trim()) return;

    if (editTaskId) {
      updateTask();
    } else {
      addTask();
    }
  }

  function addTask() {
    const newTask = {
      id: uuidv4(),
      description: taskInput,
      status: false,
    };

    setTasks(prev => [...prev, newTask]);
    setTaskInput("");
  }

  function startEdit(task) {
    setTaskInput(task.description);
    setEditTaskId(task.id);
  }

  function updateTask() {
    setTasks(prev =>
      prev.map(task =>
        task.id === editTaskId
          ? { ...task, description: taskInput }
          : task
      )
    );

    setEditTaskId(null);
    setTaskInput("");
  }

  function deleteTask(id) {
    setTasks(prev =>
      prev.filter(task => task.id !== id)
    );
  }

  function toggleTaskStatus(id) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, status: !task.status }
          : task
      )
    );
  }

  return (
    <div>
      <h2>ToDo List</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Add task..."
          value={taskInput}
          onChange={e => setTaskInput(e.target.value)}
        />
        <button type="submit">
          {editTaskId ? "Update" : "Add"}
        </button>
      </form>

      <ul>
        {tasks.map(task => (
          <Task
            key={task.id}
            task={task}
            onToggle={toggleTaskStatus}
            onDelete={deleteTask}
            onEdit={startEdit}
          />
        ))}
      </ul>
    </div>
  );
}

export default TaskList;