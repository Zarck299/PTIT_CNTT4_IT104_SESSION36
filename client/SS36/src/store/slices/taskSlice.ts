import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export interface Task {
  id: number;
  taskName: string;
  completed: boolean;
  priority: string;
}

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}

const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
};
export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  const res = await axios.get("http://localhost:8080/tasks");
  return res.data;
});
export const addTask = createAsyncThunk(
  "tasks/addTask",
  async (task: Omit<Task, "id">) => {
    const res = await axios.post("http://localhost:8080/tasks", task);
    return res.data;
  }
);
export const deleteTask = createAsyncThunk(
  "tasks/deleteTask",
  async (id: number) => {
    await axios.delete(`http://localhost:8080/tasks/${id}`);
    return id;
  }
);
export const toggleTask = createAsyncThunk(
  "tasks/toggleTask",
  async (task: Task) => {
    const res = await axios.put(`http://localhost:8080/tasks/${task.id}`, {
      ...task,
      completed: !task.completed,
    });
    return res.data;
  }
);
export const updateTask = createAsyncThunk(
  "tasks/updateTask",
  async (task: Task) => {
    const res = await axios.put(`http://localhost:8080/tasks/${task.id}`, task);
    return res.data;
  }
);

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Fetch failed";
      })
      .addCase(addTask.pending, (state) => {
        state.loading = true;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks.push(action.payload);
      })
      .addCase(addTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Add failed";
      })

      // deleteTask
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter((task) => task.id !== action.payload);
      })
      .addCase(toggleTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      });
  },
});

export default taskSlice.reducer;
