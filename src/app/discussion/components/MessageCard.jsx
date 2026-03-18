export const MessageCard = ({Image, styleClass, Name, Message}) => {
    return (
        <div className="item-left">
                    <div className={`flex gap-4 mb-4 rounded-lg  ${styleClass}`}>
                        <div className="pt-2">
                            <img src={Image} alt="" className={"rounded-full w-12 h-12"}/>
                        </div>
                        <div className="bg-white w-1/2 p-3 border-2 border-gray-200 rounded-lg">
                            <h1 className="font-bold text-lg">{Name}</h1>
                            <p class="">{Message}</p>
                        </div>
                    </div>
                </div>
    )
}