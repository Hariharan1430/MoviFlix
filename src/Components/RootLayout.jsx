import { Outlet } from "react-router-dom"
import Auth from "../utilis/auth"

const RootLayout=()=>{
    return(
        <>
        <Auth />
        <Outlet />
        </>
    )
}

export default RootLayout