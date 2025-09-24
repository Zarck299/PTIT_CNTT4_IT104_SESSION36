import {configureStore} from "@reduxjs/toolkit"
import user from "../store/slices/userSlice"
import tasks from "../store/slices/taskSlice"
 export const store = configureStore({
    reducer: {
        user,
        tasks
    }
 })
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;