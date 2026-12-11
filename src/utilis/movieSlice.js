import { createSlice } from "@reduxjs/toolkit";

const movieSlice=createSlice({
    name:"movieslice",
    initialState:{
        addmovies:null,
        trilervideo:null,
        popularmovies:null,
        topRatedMovies:null,
        upcommingMovies:null
    },
    reducers:{
        addmovietoslice:(state,action)=>{
            state.addmovies=action.payload
        },
        addtrilerslice:(state,action)=>{
            state.trilervideo=action.payload
        },
        addPopularmovieslice:(state,action)=>{
         state.popularmovies=action.payload
        },
        addTopRatedMovieslice:(state,actions)=>{
            state.topRatedMovies=actions.payload
        },addUpcomminMovies:(state,actions)=>{
            state.upcommingMovies=actions.payload
        }

    }
})

export const {addmovietoslice,addtrilerslice,addPopularmovieslice,addTopRatedMovieslice,addUpcomminMovies}=movieSlice.actions

export default movieSlice.reducer