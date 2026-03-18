import Profile from "../../assets/profile-picture-5.jpg";

export const Header = ({ profileDropDown, setProfileDropDown, setSidebarOpen }) => {
    return (
        <nav className="w-full border-b-2 border-grey bg-white fixed top-0 left-0 z-40">
            <div className="flex items-center justify-between md:pr-16  p-4">
                <button
                    className="md:hidden text-2xl text-primary"
                    onClick={() => setSidebarOpen((prev) => !prev)}
                >
                    <i className="ri-menu-line"></i>
                </button>

                <div className="flex items-center space-x-4 ml-auto">
                    <button type="button" className="text-primary">
                        <i className="ri-notification-3-line text-3xl pr-5"></i>
                    </button>

                    <button
                        type="button"
                        onClick={() => setProfileDropDown(!profileDropDown)}
                        className="flex text-sm rounded-full "
                    >
                        <span className="sr-only">Open user menu</span>
                        <img className="w-10 h-10 rounded-full" src={Profile} alt="user" />
                    </button>
                </div>
            </div>
        </nav>
    );
};
