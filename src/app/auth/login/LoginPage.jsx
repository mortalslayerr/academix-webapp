import React, { useState } from "react";
import Illustration from "../../assets/images/illustration.png"
import { Input } from "../../components/form_components/Input";
import { useForm } from "react-hook-form";
import { emailValidation, passwordValidation } from "../../utils/validations";
import { Button } from "../../components/Button";
import { baseAxios } from "../../config/baseAxios";
import toast from "react-hot-toast";
import { setCookie } from "../../../helper/utils";
import { Link, useNavigate } from "react-router-dom";
import { AuthHeading } from "../components/AuthHeading";
export const LoginPage = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const onLogin = async (data) => {
        const postObj = {
            email: data.email,
            password: data.password
        }
        try {
            setLoading(true);
            const response = await baseAxios("/auth/login", {
                data: postObj,
                method: 'POST',
            });
            if (response.status === 200) {
                setLoading(false);
                setCookie("ACCESS_TOKEN", response.data.access_token, 10);
                navigate("/dashboard");
            }

        } catch (e) {
            setLoading(false);
            console.log(e)
            const message = e?.response?.data?.message || e?.message || "Something went wrong. Please try again.";
            toast.error(message, { position: "top-right"});
        }

    }
    return (
        <>
            <div className="flex flex-row items-center h-screen">
                <div className="w-full px-3 flex flex-col justify-center md:w-1/2 md:px-32">
                    <AuthHeading title={'Welcome to Academix'} subtitle={'Login to your account'} />
                    <form action="" onSubmit={handleSubmit(onLogin)}>
                        <div className="mb-4 w-full">
                            <Input name={'email'} id={'email'} register={register} validationRules={emailValidation} type={'email'} inputClassName="w-full bg-gray-100" placeholder={'Email'} />
                            {
                                errors?.email && errors?.email.message && <p className="ml-3 text-left text-red-500">{errors?.email?.message}</p>
                            }
                        </div>
                        <div className="mb-6 w-full">
                            <Input name={'password'} id={'password'} register={register} validationRules={passwordValidation} type={'password'} inputClassName="w-full bg-gray-100" placeholder={'Password'} />
                            {
                                errors?.password && errors?.password.message && <p className="ml-3 text-left text-red-500">{errors?.password?.message}</p>
                            }
                        </div>
                        <div className="flex flex-col items-start gap-2 md:flex-row md:items-center md:justify-between my-4 mx-2 md:my-7">
                            <Input name={"rememberMe"} id={"rememberMe"} label={"Remember Me"} type={"checkbox"} register={register} wrapperClassName="flex-row-reverse text-primary items-center mb-0" />
                            <Link to={"/password/reset"} className="text-primary underline">Forgot your password?</Link>
                        </div>
                        <Button loading={loading} variant={'primary'} type={"submit"} label={"Login"} styleClass="text-xl hover:bg-[#fff] hover:text-primary border-2 border-primary w-full text-white" />
                    </form>
                </div>
                <div className="w-full hidden md:block md:w-1/2 p-8">
                    <img src={Illustration} alt="loginImage" className="max-w-full h-auto" />
                </div>
            </div>
        </>
    )
}
