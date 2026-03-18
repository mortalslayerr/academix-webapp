import { NavLink } from "react-router-dom";

export const SidebarLink = ({ title, icon }) => {
    const inactiveClassname = 'text-primary'
    const activeClassname = 'bg-primary-600 text-white rounded-full'
    return (
        <li>
            <NavLink
                to={`/${title.toLowerCase()}`}
                 className={({ isActive }) =>
                    `flex items-center  gap-4 text-lg px-3 py-2 hover:bg-primary hover:text-white rounded-full transition duration-200 ${
                    isActive ? activeClassname : inactiveClassname
                    }`
                }
            >
                <i className={`${icon}`}></i>
                <span>{title}</span>
            </NavLink>
        </li>
    );
};
