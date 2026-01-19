import {configureStore} from '@reduxToolkit'
import todoReducer from '../features/todoSlice'

export const store = configureStore({
   reducer: todoReducer
})