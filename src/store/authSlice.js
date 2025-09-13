import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    token : null,
    firstName : null,
    lastName : null,
    role : null
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers : {
        login (state , action) {
        state.token = action.payload.token;
        state.firstName = action.payload.firstName;
        state.lastName = action.payload.lastName;
        state.role = action.payload.role
        } , 
        logout (state , action) {
        state.token = null;
        state.firstName = null;
        state.lastName = null;
        state.role = null
        }
    }
})

export const {login , logout} = authSlice.actions;
export default authSlice.reducer