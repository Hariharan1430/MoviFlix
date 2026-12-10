import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../utilis/userslice"
import moviedata from "../utilis/movieSlice"

const appstore=configureStore({
    reducer:{
          user:userReducer,
          movieslice:moviedata
    }
})

export default appstore