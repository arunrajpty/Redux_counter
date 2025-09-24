import { configureStore } from '@reduxjs/toolkit'
import { counterSlice } from './slice/slice'


export const store = configureStore({
    reducer: {
        counter: counterSlice.reducer
        
    }
})

//// counterReducer is default method of export from slice
// which contain counterSlice.reducer  can access here by here
//  counter: counterReducer insted of  counter: counterSlice.reducer