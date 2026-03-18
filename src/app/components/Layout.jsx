import { Outlet } from "react-router-dom";
import { useState } from "react";
import {Sidebar} from "../layout/sidebar/Sidebar.jsx";
import {Header} from "../layout/Header/Header.jsx";
import {DropDown} from "../layout/Header/DropDown.jsx";
import {Footer} from "../layout/Footer.jsx";

export const Layout = () => {
    const [profileDropDown, setProfileDropDown] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false); 

    return (
        <div>
            <Header
                profileDropDown={profileDropDown}
                setProfileDropDown={setProfileDropDown}
                setSidebarOpen={setSidebarOpen}
            />
            <DropDown setProfileDropDown={setProfileDropDown} profileDropDown={profileDropDown} />

            <div className={"h-screen flex flex-row"}>
                <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
                <div className={"w-full flex flex-col justify-between"}>
                    <Outlet />
                    <Footer />
                </div>

            </div>


        </div>
    );
};
