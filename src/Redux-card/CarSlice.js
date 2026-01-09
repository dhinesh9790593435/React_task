import { createSlice } from "@reduxjs/toolkit";


const cardReducer = createSlice({
    name : "cart",
    initialState : {
        name : "Shop",
        quantity : 1,
        price : 500,
        total : 500
    },

    reducers : {
        increment : (state,action) => {
            state.quantity += 1
            state.total = state.price * state.quantity
        },

        decrement : (state,action) => {
            if(state.quantity > 1){
                state.quantity -= 1
                state.total = state.price * state.quantity
            }
        }
    }

})



export const {increment,decrement} = cardReducer.actions
export default cardReducer.reducer