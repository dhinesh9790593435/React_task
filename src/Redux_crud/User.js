import {createSlice} from '@reduxjs/toolkit'


const initialState = {
    users : [
        {
            id : 1,
            name : "Dhinesh"
        }
    ]
}


const userRedcers = createSlice({
    name : 'user',
    initialState,
    reducers : {
        add : (state,action) => {
            state.users = [...state.users, {id : action.payload.id,name : action.payload.name}]
        },
        remove : (state,action) => {
            state.users = state.users.filter((u) => u.id !== action.payload)
        },
        update : (state,action) => {
            state.users = state.users.map((u) => {
                if(u.id === action.payload.id){
                    u.id = action.payload.id
                    u.name = action.payload.name
                }

                return u;
            })
        }
    }
})



export const {add,remove,update} = userRedcers.actions
export default userRedcers.reducer