import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../utilis/userslice"
import moviedata from "../utilis/movieSlice"
import gptSlice from "../utilis/gptSlice"
const appstore=configureStore({
    reducer:{
          user:userReducer,
          movieslice:moviedata,
          gpt:gptSlice
    }
})

export default appstore