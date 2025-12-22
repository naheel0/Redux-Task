import { configureStore } from "@reduxjs/toolkit";
import todo from './slice'

const reduxStore = configureStore({
    reducer: {
        todo: todo,
    },
})

export default reduxStore