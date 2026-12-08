import { useState, useRef, useEffect } from "react";
import { background_image, logo_image } from "../Constants";
import styles from "../Styles/login.module.css";
import { formValidation } from "../utilis/formValidation";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utilis/firebase";

const LoginScreen = () => {
  const [formchange, setformchange] = useState(true);
  const [errormessage, seterrormssage] = useState(null);


  const email = useRef(null);
  const password = useRef(null);
  const name = useRef(null);

  const signup = () => {
    setformchange(!formchange);
    seterrormssage(null);
  };

  const validationforSignin = (event) => {
  event.preventDefault();

  seterrormssage(null);

  const value = formValidation(
    null,
    email.current.value,
    password.current.value
  );

  if (value) {
    seterrormssage(value);
    return;
  }

  signInWithEmailAndPassword(
    auth,
    email.current.value,
    password.current.value
  )
    .then((userCredential) => {
      console.log("Login Successful");
      console.log(userCredential.user);

      // Auth.jsx will handle Redux and navigation
    })
    .catch((error) => {
      switch (error.code) {
        case "auth/invalid-credential":
          seterrormssage("Invalid email or password.");
          break;

        case "auth/user-not-found":
          seterrormssage("No account found with this email.");
          break;

        case "auth/wrong-password":
          seterrormssage("Incorrect password.");
          break;

        case "auth/too-many-requests":
          seterrormssage(
            "Too many login attempts. Please try again later."
          );
          break;

        default:
          seterrormssage(error.message);
      }
    });
};

const validationforSignup = (event) => {
  event.preventDefault();

  seterrormssage(null);

  const value = formValidation(
    name.current.value,
    email.current.value,
    password.current.value
  );

  if (value) {
    seterrormssage(value);
    return;
  }

  createUserWithEmailAndPassword(
    auth,
    email.current.value,
    password.current.value
  )
    .then((userCredential) => {
      return updateProfile(userCredential.user, {
        displayName: name.current.value,
        photoURL: "https://example.com/profile.png",
      });
    })
    .then(() => {
      console.log("Profile Updated");

      // Auth.jsx will update Redux
      // Auth.jsx will navigate to /browse
    })
    .catch((error) => {
      switch (error.code) {
        case "auth/email-already-in-use":
          seterrormssage("Email is already registered.");
          break;

        case "auth/weak-password":
          seterrormssage("Password should be at least 6 characters.");
          break;

        case "auth/invalid-email":
          seterrormssage("Invalid email address.");
          break;

        default:
          seterrormssage(error.message);
      }
    });
};
  return (
    <div className={styles.maincontainer}>
      <img
        src={background_image}
        alt="background"
        className={styles.bannerimage}
      />

      <div className={styles.blurbox}></div>

      <div className={styles.logobox}>
        <img src={logo_image} alt="logo" />
      </div>

      <div className={styles.formcontainer}>
        <div className={styles.formbox}>
          <form>
            {formchange && (
              <div className={styles.loginform}>
                <h2 className={styles.heading}>Sign In</h2>
                <input
                  type="email"
                  ref={email}
                  placeholder="Email Address"
                  className={styles.inputfield}
                />

                <input
                  type="password"
                  ref={password}
                  placeholder="Password"
                  className={styles.inputfield}
                />

                <button
                  className={styles.loginbutton}
                  onClick={validationforSignin}
                >
                  Sign In
                </button>
                {errormessage === null ? null : (
                  <p className={styles.errormessage}>{errormessage}</p>
                )}

                <p className={styles.signuptext}>
                  New here?
                  <span onClick={signup}> Create Account</span>
                </p>
              </div>
            )}

            {!formchange && (
              <div className={styles.loginform}>
                <h2 className={styles.heading}>Sign Up</h2>
                <input
                  type="text"
                  ref={name}
                  placeholder="Enter name"
                  className={styles.inputfield}
                />
                <input
                  type="email"
                  ref={email}
                  placeholder="Email Address"
                  className={styles.inputfield}
                />

                <input
                  type="password"
                  ref={password}
                  placeholder="Password"
                  className={styles.inputfield}
                />

                <button
                  className={styles.loginbutton}
                  onClick={validationforSignup}
                >
                  Sign Up
                </button>

                {errormessage === null ? null : (
                  <p className={styles.errormessage}>{errormessage}</p>
                )}

                <p className={styles.signuptext}>
                  Go back to signin?
                  <span onClick={signup}> SignIn</span>
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
