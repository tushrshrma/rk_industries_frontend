import { createSlice } from "@reduxjs/toolkit";

const machineSlice = createSlice({
    name : "machine" , 
    initialState : [] , 
    reducers : {
        updateMachine ( state , action) {
            return action.payload
        }
    }
})

export const { updateMachine } = machineSlice.actions;

export default machineSlice.reducer;