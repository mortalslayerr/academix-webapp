export const BadgeComponent = ({variant,label}) => {
    return (
        <span
            className={`${variant} text-white text-sm  font-semibold px-3 py-1.5  rounded-full`}>{label}
        </span>
    );
}