import { createSlice } from "@reduxjs/toolkit";

const userdetails=createSlice({
    name:"user",
    initialState:null,
    reducers:{
        adduser:(state,actions)=>{
           return actions.payload
        },
       removeuser:(state,actions)=>{
        return null;
       }

    }
})

export const {adduser,removeuser}=userdetails.actions;

export default userdetails.reducer

