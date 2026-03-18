export const QuizCard = ({quiz_title, quiz_date,quiz_index,quiz_marks}) => {
    return (
        <div className="mb-2 bg-white border border-gray-200 rounded-lg shadow ">
            <a href="#" className="block max-w-100 p-6 text-left">
                <div className="flex items-center">
                    <div className="w-1/2">
                        <h5 className="mb-1 text-xl font-bold tracking-tight text-primary">Quiz {quiz_index}: {quiz_title}</h5>
                        <p className="font-semibold text-secondary">Conducted on:{quiz_date}</p>
                    </div>
                    <div className="flex w-1/2 justify-end">
                        <p className="">{quiz_marks}</p>
                    </div>
                </div>
            </a>
        </div>
    )
}