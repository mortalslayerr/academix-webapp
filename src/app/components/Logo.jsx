import EduNextLogo from "../assets/EduNest_Logo_1.svg";

export const Logo = () => {
    return (
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto px-0 pt-0 bg-primary">
            <a href="" className="flex items-center space-x-3 rtl:space-x-reverse">
                <img src={EduNextLogo} className="mx-auto" style={{ height: '130px', marginTop: '10px', marginLeft: '50px', paddingBottom: '10px' }} alt="EduNext Logo"/>
                {/*<span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">Flowbite</span>*/}
            </a>
        </div>
            )
            }   