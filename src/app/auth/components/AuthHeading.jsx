import React from "react";
import { Logo } from "../../components/common/Logo";
export const AuthHeading = ({ title, subtitle }) => {
    return (
        <div className="text-center">
            <Logo />
            <p className="text-2xl md:text-3xl font-semibold mb-2 ">{title}</p>
            <p className="text-base font-medium text-gray-500 mb-8 md:mb-12">
                {subtitle}
            </p>
        </div>
    )
}