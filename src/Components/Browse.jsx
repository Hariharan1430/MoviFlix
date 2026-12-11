import Header from "./Header";
import useNowPlayingMovies from "../CustomHooks/useNowplaying";
import MainCointainer from "./MainCointainer";
import styles from "../Styles/header.module.css"
import SecondaryContainer from "./SecondaryCointainer";
import usePopular from "../CustomHooks/usePopular";
import useTopRated from "../CustomHooks/useTopRated";
import useUpComming from "../CustomHooks/useUpComming";

const Browsepage=()=>{

      useNowPlayingMovies();
      usePopular();
      useTopRated();
      useUpComming();
      
      

    return(
         <div className={styles.browsepage}>
       <Header />
       <MainCointainer />
      <div className={styles.movieLists}>
        <SecondaryContainer />
    </div>
        </div>

    )
}

export default Browsepage;