import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import TaskForm from "./component/TaskForm";
import TaskItem from "./component/TaskItem";
import FilterControls from "./component/FilterControls";
import ConfirmDelete from "./component/ConfirmDelete";
import EditTaskModal from "./component/EditTaskModal";
import type { RootState, AppDispatch } from "./store/store";
import { fetchTasks, toggleTask, deleteTask, updateTask } from "./store/slices/taskSlice";

const App = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { tasks, loading, error } = useSelector((state: RootState) => state.tasks);

  const [showDelete, setShowDelete] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<{ id: number; name: string } | null>(null);

  const [showEdit, setShowEdit] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<{ id: number; taskName: string; priority: string } | null>(null);

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const handleToggle = (taskId: number) => {
    const task = tasks.find((t) => t.id === taskId);
    if (task) {
      dispatch(toggleTask(task));
    }
  };
  const handleDeleteRequest = (taskId: number, taskName: string) => {
    setTaskToDelete({ id: taskId, name: taskName });
    setShowDelete(true);
  };

  const confirmDelete = () => {
    if (taskToDelete) {
      dispatch(deleteTask(taskToDelete.id));
      setShowDelete(false);
      setTaskToDelete(null);
    }
  };
  const handleEditRequest = (taskId: number) => {
    const task = tasks.find((t) => t.id === taskId);
    if (task) {
      setTaskToEdit({ id: task.id, taskName: task.taskName, priority: task.priority });
      setShowEdit(true);
    }
  };
  const confirmEdit = (id: number, newName: string, newPriority: string) => {
    dispatch(updateTask({ id, taskName: newName, priority: newPriority, completed: false }));
    setShowEdit(false);
    setTaskToEdit(null);
  };

  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
  };

  const filteredTasks = tasks.filter(task =>
    task.taskName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-2xl mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-center"> Task Manager</h1>

      <TaskForm />
      <FilterControls
        status="all"
        priority="all"
        search={searchTerm}
        onStatusChange={() => {}}
        onPriorityChange={() => {}}
        onSearchChange={handleSearchChange}
      />

      {loading && (
        <div className="flex justify-center items-center py-6">
          <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      {error && <p className="text-center text-red-500 py-4">Lỗi: {error}</p>}

      {!loading && !error && (
        <div>
          {filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              id={task.id.toString()}
              title={task.taskName}
              completed={task.completed}
              priority={task.priority as "low" | "medium" | "high"}
              onToggle={() => handleToggle(task.id)}
              onDelete={() => handleDeleteRequest(task.id, task.taskName)}
              onEdit={() => handleEditRequest(task.id)}
            />
          ))}
        </div>
      )}
      <ConfirmDelete
        show={showDelete}
        taskName={taskToDelete?.name || ""}
        onCancel={() => setShowDelete(false)}
        onConfirm={confirmDelete}
      />
      <EditTaskModal
        show={showEdit}
        task={taskToEdit}
        allTasks={tasks}
        onCancel={() => setShowEdit(false)}
        onConfirm={confirmEdit}
      />
    </div>
  );
};

export default App;