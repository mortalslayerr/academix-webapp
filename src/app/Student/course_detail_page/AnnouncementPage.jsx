import {AnnouncementCard} from "./components/AnnouncementCard.jsx";
import {AnnouncementData} from "../data/announcement_data/AnnouncementData.jsx";
import {useParams} from "react-router-dom";


export const AnnouncementPage = () => {
    const { id } = useParams();
    // const priorityOrder = {
    //     "high": 3,
    //     "medium": 2,
    //     "low": 1,
    // }
    //
    // AnnouncementData.sort((a, b) => {
    //     return priorityOrder[b.priority.toLowerCase()] - priorityOrder[a.priority.toLowerCase()];
    // });

    let filtered = AnnouncementData;
    if(id){
        filtered = filtered.filter(a=>a.course_id == id);

        filtered.sort((a, b) => {
            return new Date(b.date_of_creation) - new Date(a.date_of_creation);
        })

        filtered.sort((a, b) => {
            return a.is_viewed - b.is_viewed;
        })
    }


    return (
        <div>
            {
                filtered.map((data, index) => {
                    return (
                        <AnnouncementCard key={index} data={data}></AnnouncementCard>
                    )
                })
            }
        </div>
    )
}