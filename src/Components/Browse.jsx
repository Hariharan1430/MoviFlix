import Header from "./Header";
import useNowPlayingMovies from "../CustomHooks/useNowplaying";
import MainCointainer from "./MainCointainer";
import styles from "../Styles/header.module.css"

const Browsepage=()=>{

      useNowPlayingMovies();

    return(
         <div className={styles.browsepage}>
       <Header />
       <MainCointainer />
        </div>

    )
}

export default Browsepage;