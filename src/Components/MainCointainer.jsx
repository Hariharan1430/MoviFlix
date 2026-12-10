import { useSelector } from "react-redux"
import VideoContainer from "./VideoContainer"
import styles from "../Styles/header.module.css"

const MainCointainer = () => {

  const moviedata=useSelector((value)=>value.movieslice.addmovies)
  if (!moviedata) return;

  const movieone=moviedata[1]
  const {id,title,overview}=movieone
  
  return (
     <div className={styles.browsepage}>
    <VideoContainer movieid={id} movietitle={title} overview={overview}/>
    </div>
  )
}

export default MainCointainer