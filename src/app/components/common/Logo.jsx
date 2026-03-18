import React from "react";
import LogoImage from "../../assets/images/Logo1.svg"
export const Logo = ({styleClass=""})=>{
    return(
        <div className={`flex justify-center items-center mb-6 ${styleClass}`}>
                <img className="w-16 h-16" src={LogoImage} alt="logo" />
                <h1 className="font-bold text-3xl  text-primary mt-2">Academix</h1>
            </div>
    )
}