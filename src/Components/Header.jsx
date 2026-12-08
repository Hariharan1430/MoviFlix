import React from 'react'
import { logo_image } from '../Constants'
import styles from "../Styles/header.module.css"
import {  signOut } from "firebase/auth";
import { useSelector } from 'react-redux';
import { auth } from '../utilis/firebase';

const Header = () => {

  const username=useSelector((store)=>store.user)

  const signOutUser = () => {
    signOut(auth)
      .then(() => {
        console.log("User Signed Out");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className={styles.header_box}>
       <div>
        <img src={logo_image} className={styles.logo_image}/>

       </div>
       <div >
        <ul className={styles.navlinks}>
            <li>favirouts</li>
            <li>Search</li>
            <li>card</li>

        </ul>
       
       </div>
       <div className={styles.profilebox}>
        <p style={{fontWeight:"900"}}>{username?.displayName || "name of the user"}</p>
       <button className={styles.signoutbutton} onClick={signOutUser}>Signout</button>
       </div>

    </div>
  )
}

export default Header