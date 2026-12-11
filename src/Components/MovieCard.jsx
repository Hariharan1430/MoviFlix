import { tmdb_url } from "../Constants";
import styles from "../Styles/MovieCard.module.css";

const MovieCard = ({ poster_path }) => {
  return (
    <div className={styles.card}>
      <img
        src={tmdb_url + poster_path}
        alt="Movie Poster"
        className={styles.poster}
      />
    </div>
  );
};

export default MovieCard;