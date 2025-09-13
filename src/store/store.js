import { configureStore } from '@reduxjs/toolkit'
import authSlice from './authSlice'
import sideBarSlice from './sideBarSlice'
import machineSlice from './machineSlice'
import userSlice from './userSlice'
import companySlice from './companiesSlice'


export const store = configureStore({
    reducer : {
        auth : authSlice ,
        sidebar : sideBarSlice,
        machines : machineSlice,
        users : userSlice,
        companies : companySlice
    }
})