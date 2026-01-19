import {createSlice,nanoid} from '@reduxjs/toolkit'

const initialState = {
    todos:[{id:'1',title:'Sample Todo'}]

}
export const todoSlice = createSlice({
    name : 'todo',
    initialState,
    reducers:{
        addTodo:(state,action) => {
          const newTodo = {
            id : nanoid(),
            title : action.payload
          }
            state.todos.push(newTodo);
        },
        removeTodo:(state,action) => {
         state.todos = state.todos.filter(todo => todo.id !== action.payload);
        },
        updateTodo:(state,action)=> {
            state.todos= state.todos.map(todo =>
                todo.id === action.payload.id ? {...todo, title: action.payload.title} : todo

            )
        },
        deleteTodo:(state,action) => {
            state.todos = state.todos.filter(todo => todo.id !== action.payload);
       
        },
      

    }

})
 export const {addTodo,removeTodo,updateTodo,deleteTodo}=todoSlice.actions;
    export default todoSlice.reducer;