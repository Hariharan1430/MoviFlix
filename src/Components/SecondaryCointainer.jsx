import { useSelector } from "react-redux";
import MovieContainer from "./MovieContainer";

const SecondaryContainer = () => {
  const moviedata = useSelector((store) => store.movieslice.addmovies);
  const moviedata2 = useSelector((store) => store.movieslice.popularmovies);
  const moviedata3 = useSelector((store) => store.movieslice.topRatedMovies);
  const moviedata4=useSelector((store)=> store.movieslice.upcommingMovies)

 if (!moviedata || !moviedata2 || !moviedata3 || !moviedata4) return;
  return (
    <div>
      <MovieContainer title="Now playing Movies" moviedata={moviedata} />
      <MovieContainer title="Top Rated Movies" moviedata={moviedata3} />
      <MovieContainer title="Popular Movies" moviedata={moviedata2} />
      <MovieContainer title="UpComming Movies" moviedata={moviedata4} />
    </div>
  );
};

export default SecondaryContainer;
