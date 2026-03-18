import { useState } from "react";
import { GenericTab } from "./GenericTab.jsx";
import {Outlet, useParams} from "react-router-dom";

export const StudentCourseDetailPage = () => {
    console.log("StudentCourseDetailPage");
    const {id} = useParams();
    console.log(id);

    const [status, setStatus] = useState("Syllabus");

    const handleTabClick = (title) => {
        setStatus(prev => (prev === title ? prev : title));
    };

    return (
        <div className="content-body !p-4">
            <ul className="w-full flex justify-around md:text-sm text-xs font-medium text-center text-gray-500 bg-white border-b border-gray-200 rounded-t-lg">
                <GenericTab title="Syllabus"
                            icon="ri-book-open-line"
                            status={status === "Syllabus" ? "active" : ""}
                            onClick={() => handleTabClick("Syllabus")}
                />
                <GenericTab title="Assignments"
                            icon="ri-file-list-3-line"
                            status={status === "Assignments" ? "active" : ""}
                            onClick={() => handleTabClick("Assignments")}
                />
                <GenericTab title="Quiz"
                            icon="ri-question-line"
                            status={status === "Quiz" ? "active" : ""}
                            onClick={() => handleTabClick("Quiz")}
                />
                <GenericTab title="Announcement"
                            icon="ri-megaphone-line"
                            status={status === "Announcement" ? "active" : ""}
                            onClick={() => handleTabClick("Announcement")}
                />
            </ul>

            <div className="bg-white">
                <Outlet />
            </div>
        </div>
    );
};
