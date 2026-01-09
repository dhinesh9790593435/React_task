import {configureStore} from '@reduxjs/toolkit'
import userRedcers from './User'


const store = configureStore({
    reducer : {
        user : userRedcers
    }
})


export default store;