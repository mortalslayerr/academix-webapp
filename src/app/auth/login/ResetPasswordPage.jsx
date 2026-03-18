import React, { useState } from "react";
import Illustration from "../../assets/images/Reset-password.png";
import { Input } from "../../components/form_components/Input";
import { useForm } from "react-hook-form";
import { confirmPasswordValidation, passwordValidation } from "../../utils/validations";
import { Button } from "../../components/Button";
import { AuthHeading } from "../components/AuthHeading";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { baseAxios } from "../../config/baseAxios";
export const ResetPassword = () => {
    const [loading, setLoading] = useState(false);
    const { register , formState:{errors} , handleSubmit , getValues} = useForm();
    const navigate = useNavigate();
    const location = useLocation();
    const { token , email } = location.state;
    const onSubmit = async(data)=>{
        const postObj = {
            token: token,
            password: data.password,
            password_confirmation: data.password_confirmation
        }
        try{
            setLoading(true);
            const response = await baseAxios("/auth/reset-password" , {
                data: postObj,
                method: 'POST'
            });
            if(response.status === 200){
                setLoading(false);
                navigate("/login");
            }
        }catch(e){
            setLoading(false);
            const message = e.response?.data.message || "Something went wrong. Please try again.";
            toast.error(message , {position:"top-right"});
        }
    }
    return (
        <>
            <div className="flex flex-row items-center h-screen">
                <div className="w-full px-3 flex flex-col justify-center md:w-1/2 md:px-32 ">
                <AuthHeading title={'Reset Password'} subtitle={`Enter your new password for ${email}` }/>
                    <form action="" onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-4 w-full">
                    <Input name={'password'} id={'password'} register={register} validationRules={passwordValidation} type={'password'} inputClassName="w-full bg-gray-100" placeholder={'Password'} />
                    {
                        errors?.password && errors?.password.message && <p className="ml-3 text-left text-red-500">{errors?.password?.message}</p>
                    }
                    </div>
                    <div className="mb-4 w-full">
                    <Input name={'password_confirmation'} id={'password_confirmation'} register={register} validationRules={{passwordValidation , ...confirmPasswordValidation(getValues)}} type={'password'} inputClassName="w-full bg-gray-100" placeholder={'Confirm Password'} />
                    {
                        errors?.password_confirmation && errors?.password_confirmation.message && <p className="ml-3 text-left text-red-500">{errors?.password_confirmation?.message}</p>
                    }
                    </div>
                    <Button loading={loading} variant={'primary'} type={"submit"} label={"Submit"} styleClass="text-xl hover:bg-[#fff] hover:text-primary border-2 border-primary w-full text-white"/>
                    </form>
                </div>
                <div className="w-full hidden md:block md:w-1/2 p-8">
                <img src={Illustration} alt="resetPasswordImage" className="max-w-full h-auto" />
            </div>
            </div>
        </>
    )
}