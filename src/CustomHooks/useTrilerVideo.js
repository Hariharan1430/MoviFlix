import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux';
import { Movies_data } from '../utilis/tmdbdata';
import { addtrilerslice } from '../utilis/movieSlice';

const useTrilerVideo = (movieid) => {
   const dispatch=useDispatch()


  useEffect(() => {
    videotriler();
  }, []);
  const videotriler = async () => {
    const data = await fetch(
      `https://api.themoviedb.org/3/movie/${movieid}/videos?language=en-US`,
      Movies_data,
    );
    const json = await data.json();
    dispatch(addtrilerslice(json))
  };
}

export default useTrilerVideo;
