import { Link } from "react-router-dom";
import { BadgeComponent } from "../BadgeComponent.jsx";
import { Button } from "../Button.jsx";

export const GenericCardComponent = ({ data, layout }) => {
    console.log(data.course_id);
    const isQuiz = layout === "quiz";
    const isAssignment = layout === "assignment";

    const isCompleted = data.status === "Completed";
    const isSubmitted = data.status === "Submitted";
    const isPending = data.status === "Pending";
    const isUpcoming = data.status === "Upcoming";

    const marks = parseInt(data.value?.substring?.(0, 2)) || 0;

    const getTitle = () =>
        data.title?.length > 35 ? data.title.substring(0, 35) + "..." : data.title;

    const getStatusBadge = () => (
        <BadgeComponent
            label={isSubmitted || isCompleted ? "Submitted" : "Not Submitted"}
            variant={(isSubmitted || isCompleted) ? "bg-green-800" : "bg-red-800"}
        />
    );

    const getQuizButton = () => (
        <Button
            label={
                isUpcoming
                    ? "Start Quiz"
                    : isPending
                        ? "Start Quiz"
                        : "View Quiz"
            }
            variant="primary"
            type="button"
            styleClass={`border-2 hover:bg-secondary-100 hover:text-primary hover:border-primary ${isUpcoming ? "opacity-50 cursor-not-allowed" : ""}`}
            onClick={() => console.log("clicked on", new Date().getTime())}
        />
    );

    // const path = isQuiz ? `/student/1/courses/${data.course_id}/quiz/${data.id}` : isCompleted ? "#" : `/student/1/courses/${data.course_id}/assignments/${data.id}`;

    const path = isQuiz
        ? (data.status !== "Pending" ? "#" : `/student/1/courses/${data.course_id}/quiz/${data.id}`)
        : `/assignments/${data.id}`;

    return (
        <div className="mb-4 w-full bg-white border border-gray-200 rounded-lg shadow">
            <Link to={path} className="block w-full p-6 text-left">
                <div className="flex items-start justify-between gap-2 md:gap-4 ">
                    <div className={""}>
                        {/* Title */}
                        <h5 className="mb-2 text-xl font-bold tracking-tight text-primary">
                            {getTitle()}
                        </h5>

                        {/* Course Name (only for assignments) */}
                        {isAssignment && data.secondary_data && (
                            <div className="flex items-center mb-1 text-secondary text-sm font-semibold">
                                <i className="ri-book-shelf-line text-sm text-primary mr-2"></i>
                                <span className="font-semibold">{data.secondary_data}</span>
                            </div>
                        )}

                        {/* Date */}
                        <div className="flex items-center text-secondary text-sm">
                            {
                                isAssignment 
                                ? (
                                <i className="ri-calendar-line text-primary mr-2 text-sm"></i>
                                ) : (
                                <div>
                                    <i className="ri-calendar-line text-primary mr-2 text-sm"></i>
                                    <span className="text-primary font-medium mr-2">Conducted on:</span>
                                </div>
                            )}
                            <span className="font-semibold">{data.date}</span>
                        </div>
                    </div>

                    {/* Right Side Content */}
                    <div className="flex justify-end">
                        {isAssignment
                            ? getStatusBadge()
                            : isCompleted
                                ? (
                                    <p className={`text-xl font-semibold ${marks > 8 ? "text-green-500" : "text-red-500"}`}>
                                        {data.value}
                                    </p>
                                )
                                : getQuizButton()
                        }
                    </div>
                </div>
            </Link>
        </div>
    );
};
