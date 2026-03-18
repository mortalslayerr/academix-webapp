import { useParams } from "react-router-dom";
import { QuizData } from "../data/quiz_data/QuizData.jsx";
import { QuizQuestionCard } from "./components/QuizQuestionCard.jsx";
import {Button} from "../../components/Button.jsx";

export const QuizDetailPage = () => {
    const { id } = useParams();
    console.log(id);

    const courseQuiz = QuizData.find(item => item.course_id == id);
    console.log(courseQuiz);

    console.log(new Date().getTime());
    return (
        <div className="content-body">
            <div className="flex flex-row justify-between mb-8 items-center md:text-3xl text-lg">
                <h1 className="font-bold text-primary ">{courseQuiz.title} Quiz</h1>
            </div>
            <div>
                {
                    courseQuiz?.questions?.map((data, index) => (
                        <QuizQuestionCard data={data} key={index}/>
                    ))
                }
            </div>
            <div className="flex justify-end">
                <Button label={"Submit"} type={"submit"} variant={"primary"} styleClass="w-44 border-2 hover:bg-secondary-100 hover:text-primary hover:border-primary"></Button>
            </div>
        </div>
    );
};
