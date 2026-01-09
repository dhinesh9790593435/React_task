import { configureStore } from "@reduxjs/toolkit";
import cardReducer from './CarSlice'


const store = configureStore({
    reducer : {
        cart : cardReducer
    }
})



export default store;