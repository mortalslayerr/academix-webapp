import {StudentCourseCard} from "../components/card_components/StudentCourseCard.jsx";
import { Breadcrumb } from "../components/common/Breadcrumb.jsx";
import {CourseData} from "./data/CourseData.jsx";
export const StudentCourses = () => {
    return (
        <div className="content-body">
            <div className="mb-6">
                <Breadcrumb paths={['Courses']}></Breadcrumb>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {
                    CourseData.map((data, index) => {
                        return (
                            <StudentCourseCard key={index} data={data}></StudentCourseCard>
                        )
                    })
                }
            </div>
        </div>
    )
}