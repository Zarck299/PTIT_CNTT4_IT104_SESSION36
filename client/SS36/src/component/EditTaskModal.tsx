import { useState, useEffect } from "react";

interface EditTaskModalProps {
  show: boolean;
  task: { id: number; taskName: string; priority: string } | null;
  allTasks: { id: number; taskName: string }[];
  onCancel: () => void;
  onConfirm: (id: number, newName: string, newPriority: string) => void;
}

const EditTaskModal = ({ show, task, allTasks, onCancel, onConfirm }: EditTaskModalProps) => {
  const [name, setName] = useState("");
  const [priority, setPriority] = useState("low");
  const [error, setError] = useState("");

  useEffect(() => {
    if (task) {
      setName(task.taskName);
      setPriority(task.priority);
    }
  }, [task]);

  if (!show || !task) return null;

  const handleUpdate = () => {
    // Validate
    if (!name.trim()) {
      setError("Tên công việc không được để trống");
      return;
    }
    if (allTasks.some((t) => t.taskName === name && t.id !== task.id)) {
      setError("Tên công việc không được trùng");
      return;
    }
    if (!priority) {
      setError("Phải chọn độ ưu tiên");
      return;
    }

    setError("");
    onConfirm(task.id, name.trim(), priority);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg w-96 p-6">
        <h2 className="text-lg font-semibold mb-4">Cập nhật công việc</h2>
        <input
          className="w-full border p-2 rounded mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select
          className="w-full border p-2 rounded mb-3"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="">-- Chọn độ ưu tiên --</option>
          <option value="low">Thấp</option>
          <option value="medium">Trung bình</option>
          <option value="high">Cao</option>
        </select>
        {error && <p className="text-red-500 mb-3">{error}</p>}

        <div className="flex justify-end gap-2">
          <button
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            onClick={onCancel}
          >
            Hủy
          </button>
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={handleUpdate}
          >
            Cập nhật
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditTaskModal;
