import {NavLink, useNavigate} from "react-router-dom";
import { logout } from "../../utils/logout";


export const DropDown = ({ profileDropDown, setProfileDropDown }) => {
    const navigate = useNavigate();
    function navigateToProfile(){
        navigate("/profile-info");
        setProfileDropDown(!profileDropDown);
    }
  return (
    <>
      <div
        className={`fix ${profileDropDown ? "" : "hidden"}
    my-4 z-40 py-1 text-base list-none bg-primary divide-y divide-gray-100 rounded-lg shadow-sm dark:bg-primary 
    right-2 top-20 
  `}
        id="user-dropdown"
      >
        <button className="flex items-center hover:bg-primary-600 w-full px-4 py-2 text-sm text-left text-grey dark:text-gray-200 justify-center" onClick={() => navigateToProfile() }>
          <i className="mr-2 text-sm text-grey dark:text-grey ri-user-line"></i>
          <span className={"text-grey"}>Profile</span>
        </button>
        <button className="flex w-full px-4 py-2 text-sm justify-center hover:bg-primary-600 text-grey dark:text-gray-200 " onClick={async () => {
          await logout()
          setProfileDropDown(false)
        }}>
          <span>Logout</span>
        </button>
      </div>
    </>
  );
};
