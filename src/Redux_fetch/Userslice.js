import { createSlice } from '@reduxjs/toolkit'

const userSlice = createSlice({
  name: 'users',
  initialState: [],   // 👈 array correct
  reducers: {
    setUser: (state, action) => action.payload
  }
})

export const { setUser } = userSlice.actions
export default userSlice.reducer


export const fetchData = () => async (dispatch) => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  const data = await res.json()   // 👈 await MUST
  dispatch(setUser(data))
}