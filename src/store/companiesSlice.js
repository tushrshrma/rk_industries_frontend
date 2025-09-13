import { createSlice } from "@reduxjs/toolkit";


const companySlice = createSlice({
    name : "company",
    initialState : [],
    reducers : {
        updateCompanies ( state , action ) {
            return action.payload
        }
    }
})

export const { updateCompanies } = companySlice.actions;
export default companySlice.reducer;