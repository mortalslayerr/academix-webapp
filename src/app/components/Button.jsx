export const Button = ({type,variant,styleClass="",label,loading,onClick,icon=""}) => {
    return (
        <button type={type}
                onClick={onClick}
                className={` 
                bg-${variant}
                hover:bg-transparent 
                text-white
                font-medium rounded-lg
                text-sm px-3 py-2
                md:text-base md:px-4 md:py-2
                ${styleClass}`
        }>
            {<i className={icon}></i>}
            {loading ? "Loading..." : label}
        </button>
    )
}