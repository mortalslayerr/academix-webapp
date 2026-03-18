export const AnnouncementCard = ({ data }) => {
    // let announcementPriority = data.priority;
    //
    // if(announcementPriority === "high"){
    //     console.log(announcementPriority);
    //     announcementPriority = "red";
    // }else if(announcementPriority === "medium"){
    //     console.log(announcementPriority);
    //     announcementPriority = "yellow";
    // }else{
    //     console.log(announcementPriority);
    //     announcementPriority = "green";
    // }


    return(
        <>
        <div className={`p-6 ${data.is_viewed? 'bg-white' : 'bg-secondary-25'} border-gray-200 rounded-lg shadow mb-3`}>
                <div>
                    <div className="flex flex-row items-center space-x-1">
                        <i className={`ri-megaphone-line md:text-lg text-sm text-primary`}></i>
                        <h5 className="font-semibold tracking-tight text-primary text-balance">{data.announcement_title}</h5>
                    </div>
                    <p className="md:text-lg text-xs text-gray-700 text-balance">{data.announcement_description}</p>
                    <div className="flex flex-row space-x-2 mt-3 font-medium text-gray-500 items-center md:text-sm text-xs">
                        <i className="ri-calendar-line text-primary"></i>
                        <p className="text-gray-500">{data.date_of_creation}</p>
                        <i className="ri-user-6-line text-primary"></i>
                        <p className="text-gray-500">{data.created_by}</p>
                    </div>
                </div>
        </div>
        </>
    )
}