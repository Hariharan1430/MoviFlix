import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addmovietoslice } from "../utilis/movieSlice";
import { Movies_data } from "../utilis/tmdbdata";

const useNowPlaying=()=>{
    
     const dispatch=useDispatch()

    const getNowPlayingmoviesData=async ()=>{
        const data= await fetch('https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1', Movies_data)
        const json=await data.json();
        console.log(json.results)
        dispatch(addmovietoslice(json.results))
    }

    useEffect(()=>{
       getNowPlayingmoviesData()
    },[])
}

export default useNowPlaying