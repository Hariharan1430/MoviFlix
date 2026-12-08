import { useDispatch } from "react-redux";
import { auth } from "./firebase";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { adduser, removeuser } from "./userslice";

const Auth=()=>{
    
   const dispatch=useDispatch()
   const navigate=useNavigate()

  useEffect(()=>{
        const unsch= onAuthStateChanged(auth, (user) => {
    if (user) {
      
    const {displayName,photoURL}=user
    dispatch(adduser({
      displayName:displayName,
      photoURL:photoURL
    }))
      navigate("/browse")
    } else {
      dispatch(removeuser())
      navigate("/")
    }
  });
    return ()=> unsch();
  
    }
  
    
    ,[])

}

export default Auth;
