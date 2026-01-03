export interface User {
  id: number
  name: string
  email: string
  website: string
}

export interface UsersState {
  items: User[]
  loading: boolean
  error: string | null
}
