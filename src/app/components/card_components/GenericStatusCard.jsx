import {Button} from "../Button.jsx";
import {useState} from "react";


export const GenericStatusCard = ({message,status_code,image="",icon_classes=""}) => {
    const [loading, setLoading] = useState(false);
    const goBack = () => {
        setLoading(true);
        try{
            setTimeout(() => {
                setLoading(false);
                window.history.back();
            },1000)
        }catch (e) {
            console.log(e);
        }
    }
    return (
        <div className="content-body w-100 p-20 bg-white border border-gray-200 rounded-lg shadow-sm">
            {image === ""
                ?
                <div className="flex flex-row justify-around">
                    <div className="flex flex-row">
                        <i className={`text-9xl text-primary ${icon_classes}`}></i>
                        <div className="flex flex-col">
                            <h5 className="text-8xl font-bold tracking-tight text-secondary">{status_code}</h5>
                            <p className="text-xl text-center font-bold text-primary">{message}</p>
                        </div>

                    </div>
                    <div className="flex flex-col justify-center">
                        <p className="text-l text-end font-medium text-primary">Please Try Again Later</p>
                        <Button label={"Go Back!"} variant={"secondary"} type={"button"} styleClass={"mt-3 border-2 hover:border-primary"} loading={loading}
                        onClick={goBack}></Button>
                    </div>
                </div>
                :
                <div>
                    <img className="w-full object-cover rounded-t-lg"
                         src={`../../../../public/assets/status_code_images/files/${image}`}
                         alt={`${status_code}`}
                    />
                </div>
            }
        </div>
    )
}