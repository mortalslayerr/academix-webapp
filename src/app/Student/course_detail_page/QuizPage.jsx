import {GenericCardComponent} from "../../components/card_components/GenericCardComponent.jsx";
import {QuizData} from "../data/quiz_data/QuizData.jsx";
import {useParams} from "react-router-dom";


export const QuizPage = () => {
    const {id} = useParams();
    let filtered = QuizData;

    if(id){
        let courseQuizzes = filtered.filter(item => item.course_id == id);
        console.log(courseQuizzes);

        courseQuizzes.sort((a, b) => {
            return new Date(b.date) - new Date(a.date);
        });
        filtered = courseQuizzes;

        filtered = filtered.map((item) => {
            const itemDate = new Date(item.date);
            const today = new Date();

            // Remove time from both dates for accurate comparison
            const itemDateOnly = new Date(itemDate.getFullYear(), itemDate.getMonth(), itemDate.getDate());
            const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());

            if (itemDateOnly.getTime() === todayOnly.getTime()) {
                item.status = "Pending"; // today, not yet attempted
            } else if (itemDateOnly.getTime() > todayOnly.getTime()) {
                item.status = "Upcoming"; // future
            } else {
                item.status = "Completed"; // past
            }

            return item;
        });

    }

    return(
        <div>
            {
                filtered.map((data, index) => {
                    return (
                        <>
                            <GenericCardComponent key={index} data={data} layout={"quiz"}></GenericCardComponent>
                        </>
                    )
                })
            }
        </div>
        // <GenericCardComponent id={"1"} value={"8/20"} title={"Quiz 1"} date={"20-06-25"} layout={"quiz"}></GenericCardComponent>
    )
}