import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:5000/api/todos";

// Async thunk to fetch todos from the backend
export const fetchTodos = createAsyncThunk("todos/fetchTodos", 
    async () => {
        const response = await axios.get(API_URL);
        return response.data;
});

//Async thunk to add a new todo
export const addTodo = createAsyncThunk(
  'todos/addTodo',
  async (todo) => {
    const response = await axios.post(API_URL, todo)
    return response.data
  }
)

// Async thunk to delete a todo
export const deleteTodo = createAsyncThunk(
  'todos/deleteTodo',
  async (id) => {
    await axios.delete(`${API_URL}/${id}`)
    return id
  }
)

// Create a slice for todos
const todoSlice = createSlice({
  name: 'todos',
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchTodos.pending, state => {
        state.loading = true
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false
        state.list = action.payload
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(addTodo.fulfilled, (state, action) => {
        state.list.push(action.payload)
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.list = state.list.filter(
          todo => todo._id !== action.payload
        )
      })
  },
})

export default todoSlice.reducer
