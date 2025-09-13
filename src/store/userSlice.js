import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name : 'user',
    initialState : [],
    reducers : {
        updateUsers (state , action) {
         return action.payload;
        }
    }
})

export const { updateUsers } = userSlice.actions;
export default userSlice.reducer;