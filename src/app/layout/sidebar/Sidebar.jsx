import { Button } from "../../components/Button.jsx";
import { Logo } from "../../components/common/Logo.jsx";
import { SidebarMenu } from "./components/SidebarMenu.jsx";
import classNames from "classnames"; 

export const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
    return (
        <>
        
            <div
                className={classNames(
                    " fixed inset-0 bg-opacity-50 md:hidden transition-opacity",
                    { hidden: !sidebarOpen }
                )}
                onClick={() => setSidebarOpen(false)}
            ></div>

            <aside
                id="logo-sidebar"
                className={classNames(
                    "z-50 xl:fixed lg:fixed md:fixed fixed top-0 left-0 w-64 pt-5 xl:w-64 lg:w-64 md:w-64 h-full bg-white border-r border-gray-200 transform transition-transform duration-300",
                    {
                        "-translate-x-full": !sidebarOpen,
                        "translate-x-0": sidebarOpen,
                        "md:translate-x-0 md:static md:block": true,
                    }
                )}
                aria-label="Sidebar"
            >   
                <div className="flex justify-end mr-2">
                <Button styleClass="md:hidden block text-primary !p-0" icon="ri-arrow-left-line text-2xl text-primary" variant={""} onClick={()=>{setSidebarOpen(false)}} />
                </div>
                <Logo styleClass={'!justify-start'}/>
                <SidebarMenu />
            </aside>
        </>
    );
};
