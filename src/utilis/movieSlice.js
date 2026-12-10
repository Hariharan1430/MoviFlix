import { createSlice } from "@reduxjs/toolkit";

const movieSlice=createSlice({
    name:"movieslice",
    initialState:{
        addmovies:null,
        trilervideo:null
    },
    reducers:{
        addmovietoslice:(state,action)=>{
            state.addmovies=action.payload
        },
        addtrilerslice:(state,action)=>{
            state.trilervideo=action.payload
        }

    }
})

export const {addmovietoslice,addtrilerslice}=movieSlice.actions

export default movieSlice.reducer