import {Link} from "react-router-dom";

export const GenericTab = ({ title, icon, status = "", onClick,children,}) => {
    const lowerCaseTabTitle = title.toLowerCase();
    console.log("GenericTab");
    return (
        <div className="flex">
            <li className="me-2">
                <Link
                    to={`${lowerCaseTabTitle}`}
                    onClick={() => {
                        if (onClick) onClick();
                    }}
                    className={`
                        inline-flex items-center justify-center p-4 rounded-t-lg
                        ${status === "active" 
                        ? "border-b-2 text-primary border-primary hover:text-secondary hover:border-secondary active"
                        : "hover:border-b-2 text-gray-500 hover:text-gray-600 hover:border-gray-300 group"
                        }
                    `}>

                    <i className={`${icon} md:text-xl mr-1 text-sm`}></i>
                    {title}
                </Link>
            </li>
            {status === "active" &&
                <div className="w-full">
                    {children}
                </div>
            }
        </div>
    );
};
