import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";
import { fetchTasks, addTask, deleteTask, toggleTask } from "../store/slices/taskSlice";

export default function TaskManager() {
  const [taskName, setTaskName] = useState("");
  const [priority, setPriority] = useState("HIGH");

  const tasks = useSelector((state: RootState) => state.tasks.tasks);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const handleAdd = () => {
    if (!taskName.trim()) return;
    dispatch(addTask({ taskName, completed: false, priority }));
    setTaskName("");
  };

  return (
    <div style={{ width: "600px", margin: "0 auto" }}>
      <h2>📑 Task Manager</h2>
      <div>
        <input
          type="text"
          value={taskName}
          placeholder="Công việc mới"
          onChange={(e) => setTaskName(e.target.value)}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="HIGH">Cao</option>
          <option value="MEDIUM">Trung bình</option>
          <option value="LOW">Thấp</option>
        </select>
        <button onClick={handleAdd}>Thêm</button>
      </div>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => dispatch(toggleTask(task))}
            />
            <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
              {task.taskName}
            </span>
            <span> [{task.priority}] </span>
            <button onClick={() => dispatch(deleteTask(task.id))}>🗑</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
