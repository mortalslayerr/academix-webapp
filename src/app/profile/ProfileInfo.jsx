import { Input } from "../components/form_components/Input";
import { useForm } from "react-hook-form";
import profile from "../assets/profile-picture-5.jpg";
import { Breadcrumb } from "../components/common/Breadcrumb";

export const ProfileInfo = () => {
    const { register } = useForm();

    return (
            <div className="content-body">
            <div className="mb-5 flex justify-center md:justify-start">
                <Breadcrumb paths={["Profile"]} />
            </div>
            <div className="xl:text-lg xl:text-left lg:text-lg lg:text-left md:text-md md:text-center text-md text-center text-gray-600 mb-5 md:mb-7">Manage Your Profile and Settings</div>

            {/* Profile Picture and Info */}
            <div className="flex xl:flex-row lg:flex-row md:flex-col flex-col items-center lg:gap-3 xl:gap-3 md:gap-4 gap-4 xl:text-left lg:text-left md:text-center text-center">
                <img className="w-24 h-24 rounded-full" src={profile} alt="Rounded avatar" />
                <div className="text-left">
                    <h1 className="md:text-3xl text-2xl text-primary text-center md:text-left">Your Name</h1>
                    <div className="md:text-md text-md text-gray-600 text-md text-center md:text-left p-[0.3rem] sm:text-base lg:text-lg">Your Email address <span>- Role</span></div>
                </div>
            </div>

            <div className="mt-6 grid md:grid-cols-2 md:gap-6 md:w-2/3 gap-5">
                 <Input
                    type="text"
                    register={register}
                    validationRules={{ required: "First name is required" }}
                    label="First name"
                    id="first_name"
                    name="first_name"
                    wrapperClassName="flex flex-col !items-start text-primary"
                    inputClassName="w-full"
                    placeholder="First name"
                    disabled={true}
                />
                <Input
                    type="text"
                    register={register}
                    validationRules={{ required: "Last name is required" }}
                    label="Last name"
                    id="last_name"
                    name="last_name"
                    wrapperClassName="flex flex-col !items-start text-primary"
                    inputClassName="w-full"
                    placeholder="Last name"
                    disabled={true}
                />
                <Input
                    type="text"
                    register={register}
                    validationRules={{ required: "Email is required" }}
                    label="Email"
                    id="email"
                    name="email"
                    wrapperClassName="flex flex-col !items-start text-primary"
                    inputClassName="w-full"
                    placeholder="Email"
                    disabled={true}
                />
                <Input
                    type="number"
                    register={register}
                    validationRules={{ required: "Phone Number of birth is required" }}
                    label="Phone Number"
                    id="phone_number"
                    name="phone_number"
                    wrapperClassName="flex flex-col !items-start text-primary"
                    inputClassName="w-full"
                    placeholder="Phone Number"
                    disabled={true}
                />
                <Input
                        type="text"
                        register={register}
                        validationRules={{ required: "College Name is required" }}
                        label="College Name"
                        id="college_name"
                        name="college_name"
                        wrapperClassName="flex flex-col !items-start text-primary"
                        inputClassName="w-full"
                        placeholder="College Name"
                        disabled={true}
                    />
                    <Input
                        type="text"
                        register={register}
                        validationRules={{ required: "Role is required" }}
                        label="Role"
                        id="role"
                        name="role"
                        wrapperClassName="flex flex-col !items-start text-primary"
                        inputClassName="w-full"
                        placeholder="Role"
                        disabled={true}
                    />
            </div>
        </div>
    );
};
