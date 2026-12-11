import { useEffect } from "react"
import { Movies_data } from "../utilis/tmdbdata"
import { useDispatch } from "react-redux"
import { addPopularmovieslice } from "../utilis/movieSlice"

const usePopular=()=>{
    const dispatch=useDispatch()
    useEffect(()=>{
        fetchpopularMovies()
    },[])

    const fetchpopularMovies=async ()=>{
        const data=await fetch('https://api.themoviedb.org/3/movie/popular?language=en-US&page=1', Movies_data)
        const json=await data.json();
     dispatch (addPopularmovieslice(json.results))
       
    }
 
}

export default usePopular;