import { configureStore, createStore } from "@reduxjs/toolkit";
import tasksReducer from "./task.js";


const store = configureStore({
    reducer: {
        tasks: tasksReducer
    }
});

export default store;
