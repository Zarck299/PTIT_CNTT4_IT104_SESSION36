import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  FormHelperText,
} from "@mui/material";
import React, { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store/store";
import { addTask, fetchTasks } from "../store/slices/taskSlice";

const TaskForm: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const tasks = useSelector((state: RootState) => state.tasks.tasks);

  const [taskName, setTaskName] = useState("");
  const [priority, setPriority] = useState<"" | "low" | "medium" | "high">("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskName.trim()) {
      setError("Công việc không được bỏ trống");
      inputRef.current?.focus();
      return;
    }

    if (tasks.some((t) => t.taskName.toLowerCase() === taskName.toLowerCase())) {
      setError("Công việc đã tồn tại");
      inputRef.current?.focus();
      return;
    }

    if (!priority) {
      setError("Vui lòng chọn độ ưu tiên");
      return;
    }

    setError("");
    await dispatch(
      addTask({
        taskName,
        priority,
        completed: false,
      })
    );
    setTaskName("");
    setPriority("");
    inputRef.current?.focus();
    dispatch(fetchTasks());
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-4 items-center bg-white p-4 rounded-2xl shadow-md"
    >
      <TextField
        inputRef={inputRef}
        label="Công việc mới"
        variant="outlined"
        size="small"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        error={!!error && error.includes("Công việc")}
        helperText={error.includes("Công việc") ? error : ""}
        className="flex-1"
      />

      <FormControl
        size="small"
        className="w-36"
        error={!!error && error.includes("ưu tiên")}
      >
        <InputLabel>Ưu tiên</InputLabel>
        <Select
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value as "low" | "medium" | "high")
          }
          label="Ưu tiên"
        >
          <MenuItem value="low">Thấp</MenuItem>
          <MenuItem value="medium">Trung bình</MenuItem>
          <MenuItem value="high">Cao</MenuItem>
        </Select>
        {error.includes("ưu tiên") && <FormHelperText>{error}</FormHelperText>}
      </FormControl>

      <Button type="submit" variant="contained" color="primary">
        Thêm
      </Button>
    </form>
  );
};

export default TaskForm;
