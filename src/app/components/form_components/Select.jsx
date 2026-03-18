export const Select=({label,validationRules,register,options,placeHolder,name,wrapperClassName='',selectClassName=''})=>{
    return(
        <div className={`flex gap-2 items-center mb-4 ${wrapperClassName}`}>
            <label htmlFor={name}>{label}</label>
            <select className={`p-2 border rounded-md ${selectClassName}`} id={name} name={name} {...register(name,validationRules)}>
                <option value={""}>{placeHolder}</option>
                {
                    options && options?.map((option)=>(
                        <option key={option.value} value={option.value}>{option.label}</option>
                    ))
                }
            </select>
        </div>
    )
}