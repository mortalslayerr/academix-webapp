import {useState} from "react";

export const QuizQuestionCard = ({ data}) => {
    console.log(data);

    const [radioState, setRadioState] = useState("");

    const [correctAnswer, setCorrectAnswer] = useState(0);
    const radioChangeHandler = (id) => {

        setRadioState(id);
        console.log(id);

        const selectedLabelID = id.split("-");
        console.log(selectedLabelID[2]);
        console.log(data.correct_answer);


        var selector = 'label[for="' + id + '"]';
        const label = document.querySelector(selector);
        console.log(label.textContent);
        let selectedLabel = label.textContent;

        if(data.correct_answer === selectedLabel){
            console.log("Correct");
            setCorrectAnswer(prev => {
                let newCount = prev + 1;
                prev = newCount;
                console.log("correct answers", prev);
                return prev;
            });
        }
    }

    return (
        <>
            <div className="w-full bg-white border border-gray-200 rounded-lg shadow p-6 text-left mb-4">
                <div>
                    <h2 className="md:text-xl font-semibold text-primary mb-4">{data.id}) {data.question}</h2>
                    <ul className="w-full md:text-sm font-medium text-primary bg-white border border-gray-200 rounded-lg">
                        {data.options.map((option, index) => (
                            <li key={index} className="w-full border-t border-gray-200 rounded-t-lg mb-2">
                                <div className="flex items-center ps-3">
                                    <input
                                        id={`list-radio-${data.id}-${index}`}
                                        type="radio"
                                        name={`list-radio-${data.id}`}
                                        className={`w-4 h-4 bg-gray-100${
                                            radioState === `list-radio-${data.id}-${index}` ? 'ring-2 ring-blue-500' : ''
                                        }`}
                                        onChange={() => {radioChangeHandler(`list-radio-${data.id}-${index}`)}}
                                />
                                    <label
                                        htmlFor={`list-radio-${data.id}-${index}`}
                                        className="w-full py-3 ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                                    >
                                        {option}
                                    </label>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    )
}