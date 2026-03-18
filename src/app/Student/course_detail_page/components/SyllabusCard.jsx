export const SyllabusCard = ({ data }) => {
    return (
        <>
            <div>
                <div className="block w-full p-6 bg-white border border-gray-200 rounded-lg shadow mb-3">
                    <h5 className="mb-3 md:text-2xl font-bold tracking-tight text-primary">Course Description</h5>
                    <p className="font-normal text-gray-700 ml-4">{data.description}</p>
                </div>
                <div className="block w-full p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
                    <h5 className="mb-3 md:text-2xl font-bold tracking-tight text-primary">Learning Objectives</h5>
                    <div className="flex flex-col gap-y-5 ml-4">
                        {data.learning_objectives.map((objective, index) => (
                            <label key={index} className="flex items-center gap-2 text-gray-700">
                                <input className="accent-primary w-5 h-5" type="checkbox" checked={objective.is_completed}/>
                                {objective.title}
                            </label>
                        ))}

                    </div>
                </div>
            </div>
        </>
    )
}