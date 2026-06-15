import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from 'uuid';


// {
//   description: "optional",
//   priority: "low | medium | high",
//   status: "active | completed | migrated",
// }


const initialTasks = {
    tasks: []
}


const tasksSlice = createSlice({
    name: "tasks",
    initialState: initialTasks,
    reducers: {
        addTask(state, action) {
            const { name, category } = action.payload;
            const now = new Date().toLocaleTimeString();
            const id = uuidv4();
            const task = {
                id, name, category, createdAt: now, status: "active"
            };
            state.tasks.push(task);
        },
        deleteTask(state, action) {
            const { id } = action.payload;
            state.tasks = state.tasks.filter(task => task.id !== id);
        },
        editTask(state, action) {
            const { id, name, category } = action.payload;
            const existingTask = state.tasks.find(task => task.id === id);

            if (existingTask) {
                existingTask.name = name;
                existingTask.category = category;
            }
        },
        updateStatus(state, action) {
            const { id, status } = action.payload;
            const existingTask = state.tasks.find(task => task.id === id);

            if (existingTask) {
                existingTask.status = status;
            }
        }
    }
})

export default tasksSlice.reducer;
export const taskActions = tasksSlice.actions;
