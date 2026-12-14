import React from "react";
import { logo_image } from "../Constants";
import styles from "../Styles/header.module.css";
import { signOut } from "firebase/auth";
import { useDispatch, useSelector } from "react-redux";
import { auth } from "../utilis/firebase";
import { gptSearch, setlanguege } from "../utilis/gptSlice";
import { selectValue } from "../utilis/languageContants";

const Header = () => {
  const username = useSelector((store) => store.user);
  const dispatch = useDispatch();

  const selectValueforButton = useSelector(
    (store) => store.gpt.showGptSearch
  );

  const languageValue = useSelector(
    (store) => store.gpt.languageValue
  );

  const signOutUser = () => {
    signOut(auth)
      .then(() => console.log("Signed Out"))
      .catch(console.log);
  };

  const gptSeach = () => {
    dispatch(setlanguege("English"));
    dispatch(gptSearch());
  };

  const textGetter = (e) => {
    dispatch(setlanguege(e.target.value));
  };

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <img src={logo_image} className={styles.logo} alt="logo" />
      </div>

      <div className={styles.right}>
        {!selectValueforButton && (
          <select
            value={languageValue}
            onChange={textGetter}
            className={styles.select}
          >
            {selectValue.map((value) => (
              <option
                key={value.inilizer}
                value={value.inilizer}
              >
                {value.text}
              </option>
            ))}
          </select>
        )}

        <button
          className={styles.primaryBtn}
          onClick={gptSeach}
        >
          GPT Search
        </button>

        <button
          className={styles.secondaryBtn}
          onClick={signOutUser}
        >
          Sign Out
        </button>

        <span className={styles.username}>
          {username?.displayName || "User"}
        </span>
      </div>
    </header>
  );
};

export default Header;