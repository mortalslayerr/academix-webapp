import { SyllabusData} from "../data/syllabus_data/SyllabusData.jsx";
import {SyllabusCard} from "./components/SyllabusCard.jsx";
import {useParams} from "react-router-dom";

export  const SyllabusPage = () => {
    const { id } = useParams();
    console.log(id);
    let filtered = SyllabusData;

    filtered = filtered.filter(item => item.course_id == id);
    console.log(filtered);

    return(
        <>
            {
                filtered.map((data, index) => {
                    return (
                        <>
                            <SyllabusCard key={index} data={data}></SyllabusCard>
                        </>
                    )
                })
            }
        </>
    )
}