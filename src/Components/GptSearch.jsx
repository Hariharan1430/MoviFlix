import React from "react";
import { background_image } from "../Constants";
import style from "../Styles/GptSearch.module.css";
import { lang } from "../utilis/languageContants";
import { useSelector } from "react-redux";

const GptSearch = () => {

  const SearchValue = useSelector(
    (store) => store.gpt.languageValue
  );

  return (
    <div className={style.page}>

      <img
        src={background_image}
        alt="background"
        className={style.banner}
      />

      <div className={style.overlay}></div>

      <div className={style.content}>

        <h1>{lang[SearchValue].header}</h1>

        {/* <p>
          Search millions of movies instantly.
        </p> */}

        <form className={style.form}>

          <input
            type="text"
            placeholder={lang[SearchValue].placeholdertext}
            className={style.input}
          />

          <button className={style.button}>
            {lang[SearchValue].searchtext}
          </button>

        </form>

      </div>

    </div>
  );
};

export default GptSearch;