import MovieCard from "./MovieCard";
import styles from "../Styles/MovieContainer.module.css";

const MovieContainer = ({ title, moviedata }) => {
  return (
    <div className={styles.movieSection}>
      <h2 className={styles.title}>{title}</h2>

      <div className={styles.movieRow}>
        {moviedata?.map((movie) => (
          <MovieCard
            key={movie.id}
            poster_path={movie.poster_path}
          />
        ))}
      </div>
    </div>
  );
};

export default MovieContainer;