import {BadgeComponent} from "../../components/BadgeComponent.jsx";
import {Button} from "../../components/Button.jsx";
import {useState} from "react";

export const StudentDetailCard = ({student}) => {

    const [loading, setLoading] = useState(false);
    // const [loadingReject, setLoadingReject] = useState(false);

    const addStudent = () => {
        setLoading(true);
        try{
            setTimeout(() => {
                setLoading(false);
                console.log("Student added!");
            }, 2000);
        }catch (e) {
            console.log(e);
        }
    }
    const removeStudent = () => {
        setLoading(true);
        try{
            setTimeout(() => {
                setLoading(false);
                console.log("Student Removed!");
            }, 2000);
        }catch (e) {
            console.log(e);
        }
    }
    // const rejectRequest = () => {
    //     setLoadingReject(true);
    //     try{
    //         setTimeout(() => {
    //             setLoadingReject(false);
    //             console.log("Student Request Rejected");
    //         }, 2000);
    //     }catch (e) {
    //         console.log(e);
    //     }
    // }

    return (
        <div className="w-full p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <img
                        src={`../../../../assets/Images/${student.avatar}.jpg`}
                        alt="student avatar"
                        className="rounded-full w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20"
                    />
                    <div className="text-left space-y-1">
                        <h5 className="text-base font-bold text-primary">{student.name}</h5>
                        <a href={student.email} className="text-sm text-secondary font-medium">{student.email}</a>
                        {student.joined_date !== "" && <p className="text-sm text-secondary font-light">Joined on: {student.joined_date}</p>}
                        <p className="text-sm text-secondary font-light">{student.city} {student.state}</p>
                    </div>
                </div>

                <div className="flex justify-start md:justify-end">
                    {
                        <div className="flex flex-row space-x-4">
                                <Button label={""}
                                        variant={"primary"}
                                        type={"button"}
                                        styleClass={"border-2 hover:bg-secondary-100 hover:text-primary hover:border-primary"}
                                        icon={"ri-chat-3-line"}
                                    ></Button>
                        <Button label={""}
                                    variant={"red-900"}
                                    onClick={removeStudent}
                                    loading={loading}
                                    type={"button"}
                                    styleClass={"bg-red-900 border-2 hover:bg-red-200 hover:text-red-900 hover:border-red-900"}
                                    icon={"ri-user-minus-line"}
                            >

                            </Button>

                            </div>
                    }
                    {/*<Button label={"Reject Request"} variant={"red-800"} type={"button"} styleClass={"border-2 hover:bg-red-200 hover:text-red-900 hover:border-red-900"} loading={loadingReject} onClick={rejectRequest}></Button>*/}
                </div>
            </div>
        </div>
    )
}