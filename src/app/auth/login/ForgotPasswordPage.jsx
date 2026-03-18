import React, { useState } from "react";
import { Input } from "../../components/form_components/Input";
import { useForm } from "react-hook-form";
import { emailValidation } from "../../utils/validations";
import { Button } from "../../components/Button";
import Illustration from "../../assets/images/Forgot-password.png";
import { baseAxios } from "../../config/baseAxios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { AuthHeading } from "../components/AuthHeading";

export const ForgotPasswordPage = ()=>{
    const {register , handleSubmit, formState:{errors}} = useForm();
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const onSubmit = async(data)=>{
        const postObj = {
            email: data.email
        }
        try{
            setLoading(true);
            const response = await baseAxios("/auth/forgot-password" , {
                data: postObj,
                method: 'POST'
            });
            if(response.status === 200){
                setLoading(false);
                navigate("/verify-otp" , {state: {email: data.email}});
            }
        }catch(e){
            setLoading(false);
            const message = e.response.data?.message || "Something went wrong. Please try again.";
            toast.error(message , {position:"top-right"});
        }
    }
    return(
        <div className="flex flex-row items-center h-screen">
            <div className="w-full px-3 flex flex-col justify-center md:w-1/2 md:px-32 ">
            <AuthHeading title={'Forgot Password ?'} subtitle={'Enter your email to reset your password.'}/>
           <form action="" onSubmit={handleSubmit(onSubmit)}>
           <div className="mb-8 w-full">
            <Input register={register} validationRules={emailValidation} name={"email"} id={"email"} placeholder={"Email"} type={"email"} inputClassName="w-full bg-gray-100"/>
            {
                errors?.email && errors?.email.message && <p className="ml-3 text-left text-red-500">{errors?.email?.message}</p>
            }
            </div>
            <div className="flex items-center justify-between gap-5 ms-4">
                <Button onClick={()=>{navigate("/login")}} type={"submit"} styleClass="text-[#000] bg-gray-300 w-1/2 hover:!bg-gray-400" label={"Cancel"}/>
                <Button loading={loading} type={"submit"} variant={"primary"} styleClass="text-white !w-1/2 border-2 border-primary hover:bg-[#fff] hover:text-primary" label={"Submit"}/>
            </div>
           </form>
            </div>
            <div className="w-full hidden md:block md:w-1/2 p-8">
                <img src={Illustration} alt="forgotPasswordImage" className="max-w-full h-auto" />
            </div>
        </div>
    )
}