import { useSelector } from "react-redux";
import usetrilervideo from "../CustomHooks/useTrilerVideo";
import styles from "../Styles/VideoContainer.module.css";

const VideoContainer = ({ movieid, movietitle, overview }) => {
  usetrilervideo(movieid);

  const trilerdata = useSelector((value) => value.movieslice.trilervideo);

  if (!trilerdata) return;

  const mytrailer =
  trilerdata.results.find((video) => video.type === "Trailer") ||
  trilerdata.results.find((video) => video.type === "Teaser");
  const keyvalue = mytrailer.key;
  console.log(keyvalue);

  return (
    <div className={styles.videoContainer}>
      <div className={styles.videoBackground}>
        <iframe
          src={`https://www.youtube.com/embed/${keyvalue}?autoplay=1&mute=1&controls=0&loop=1&playlist=${keyvalue}&modestbranding=1&showinfo=0&rel=0`}
          title="Trailer"
          allow="autoplay; encrypted-media"
          allowFullScreen
        ></iframe>
      </div>

      <div className={styles.videoOverlay}></div>

      <div className={styles.contentContainer}>
        <h2>{movietitle}</h2>

        <p>{overview}</p>

        <div className={styles.buttonContainer}>
          <button className={styles.playButton}>▶ Play</button>

          <button className={styles.infoButton}>ℹ More Info</button>
        </div>
      </div>
    </div>
  );
};

export default VideoContainer;
