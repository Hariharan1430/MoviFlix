import { useEffect } from "react"
import { Movies_data } from "../utilis/tmdbdata";
import { useDispatch } from "react-redux";
import { addTopRatedMovieslice } from "../utilis/movieSlice";

const useTopRated=()=>{
    const dispatch=useDispatch();

    useEffect(()=>{
        fetchTopRatedmovies();

    },[])

   async function fetchTopRatedmovies(){
        const data=await fetch('https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1', Movies_data)
        const json=await data.json();
        dispatch(addTopRatedMovieslice(json.results))
        

   }

// const fetchTopRatedmovies=async ()=>{
//       const data=await fetch('https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1', Movies_data)
//         const json=await data.json();
//         dispatch(addTopRatedMovieslice(json.results))
// }
  
}

export default useTopRated;