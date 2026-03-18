import React, { useState } from "react";
import { Button } from "../../components/Button";
import Illustration from "../../assets/images/VerifyOTPIllustration.png";
import { OTPInput } from "../../components/common/OTPInput";
import { AuthHeading } from "../components/AuthHeading";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { minLength, numberValidation, requiredValidation } from "../../utils/validations";
import toast from "react-hot-toast";
import { baseAxios } from "../../config/baseAxios";

export const VerifyOTP = () => {
    const [loading, setLoading] = useState(false);
    const {register , handleSubmit , formState:{errors} , setValue , watch} = useForm();
    const otp = watch("otp")
    const navigate = useNavigate();
    const location = useLocation();
    const { email } = location.state;
    const onSubmit = async(data)=>{
        const postObj = {
            email: email,
            otp: data.otp
        }
        try{
            setLoading(true);
            const response = await baseAxios("/auth/verify-otp" , {
                data: postObj,
                method: 'POST'
            });
            if(response.status === 200){
            setLoading(false);
                navigate("/reset-password" , {state:{token: response.data?.token, email: email}});
            }
        }catch(e){
            setLoading(false);
            const message = e.response?.data.message || "Something went wrong. Please try again.";
            toast.error(message , {position:"top-right"});
        }
    }
    return (
        <div className="flex flex-row items-center h-screen">
            <div className="w-full md:w-1/2 px-6 md:px-32 py-10 flex flex-col justify-center">
                <AuthHeading title={'Verify OTP'} subtitle={`OTP sent to ${email}`}/>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <input
                    type="hidden"
                    {...register("otp", {
                        required: "OTP is required",
                        minLength: {
                        value: 6,
                        message: "OTP must be 6 digits",
                        },
                        pattern: {
                        value: /^\d+$/,
                        message: "OTP must contain only digits",
                        },
                    })}
                    />
                    {errors.otp && (
                    <p className="text-red-500 text-sm text-center mb-4">
                        {errors.otp.message}
                    </p>
                    )}
                    <div className="mb-6 place-self-center">
                        <OTPInput value={otp} onChange={val => setValue("otp" , val)} />
                    </div>
                    <Button
                        loading={loading}
                        variant="primary"
                        type="submit"
                        label="Verify OTP"
                        styleClass="text-xl hover:bg-white hover:text-primary border-2 border-primary w-full text-white"
                    />
                </form>
            </div>

            <div className="w-full hidden md:block md:w-1/2 p-8">
                <img src={Illustration} alt="verifyOTPImage" className="max-w-full h-auto" />
            </div>
        </div>
    );
};
