import { Navigate } from "react-router-dom"
import { getCookie } from "../helper/utils"

export const ProtectedRoute = ({component}) => {
    let token = getCookie("ACCESS_TOKEN")
    if(!token){
        return <Navigate to={"/login"} replace={true}/>
    }
    return component
}