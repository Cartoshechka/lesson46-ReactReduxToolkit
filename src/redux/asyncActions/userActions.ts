import { createAsyncThunk } from '@reduxjs/toolkit'
import type { User } from '../../redux/types'

// Асинхронное действие для получения пользователей
export const fetchUsers = createAsyncThunk<
  User[],
  void,
  { rejectValue: string }
>('users/fetchUsers', async (_, { rejectWithValue }) => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    if (!response.ok) {
      throw new Error('Server error')
    }
    return (await response.json()) as User[]
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Unknown error',
    )
  }
})
