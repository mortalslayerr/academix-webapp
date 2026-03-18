import React from 'react'

export const Input = ({type , label , id , name , register , validationRules , wrapperClassName='', inputClassName='',disabled=false,acceptType,placeholder}) => {
    return (
        <div className={`flex gap-2 items-center ${wrapperClassName}`}>
            <label htmlFor={id} className={"whitespace-nowrap"}>{label}</label>
            <input accept={acceptType} id={id} name={name} type={type} className={`p-2 border focus:outline-none rounded-md ${inputClassName}`} {...register(name , validationRules)} disabled={disabled} placeholder={placeholder} />
        </div>
    )
}