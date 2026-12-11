import { useEffect } from "react"
import { Movies_data } from "../utilis/tmdbdata"
import { useDispatch } from "react-redux"
import { addUpcomminMovies } from "../utilis/movieSlice"

const useUpComming=()=>{
    const dispatch=useDispatch()

  useEffect(()=>{
   fetchupCommingMovies()
  },[])

  const fetchupCommingMovies=async ()=>{
      

const data=await fetch('https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1', Movies_data)
const json=await data.json()
dispatch(addUpcomminMovies(json.results))
  }
}

export default useUpComming