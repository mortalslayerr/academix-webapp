import {ProfCourseCard} from "./components/ProfCourseCard.jsx";
import { Breadcrumb } from "../components/common/Breadcrumb.jsx";
import { Button } from "../components/Button.jsx";
import { useNavigate } from "react-router-dom";

export const Courses = () => {
    const navigate = useNavigate();
    const Courses = [
        {
            title: "Math aaaaaaaaaaaaaaaaaaaaaaaaaa",
            description: "Maths is the study of numbers, equations, functions, and geometric shapes.",
            cover_image: "course_image_1.jpg",
            profile_image: "course_image_1.jpg",
            lessons: [
                {
                    name: "Lesson 1: Introduction to Numbers",
                    start_date: "2025-06-10",
                    end_date: "2025-06-12"
                },
                {
                    name: "Lesson 2: Basic Algebra",
                    start_date: "2025-06-13",
                    end_date: "2025-06-15"
                }
            ],
            students: [
                { name: "Student 1", enroll_date: "2025-06-10", student_profile_image: "course_image_1.jpg" },
                { name: "Student 2", enroll_date: "2025-06-11", student_profile_image: "course_image_1.jpg" }
            ]
        },
        {
            title: "Science",
            description: "Science explores the physical and natural world through observation and experiment.",
            cover_image: "course_image_1.jpg",
            profile_image: "course_image_1.jpg",
            lessons: [
                {
                    name: "Lesson 1: Scientific Method",
                    start_date: "2025-06-16",
                    end_date: "2025-06-18"
                },
                {
                    name: "Lesson 2: Physics Basics",
                    start_date: "2025-06-19",
                    end_date: "2025-06-21"
                }
            ],
            students: [
                { name: "Student 3", enroll_date: "2025-06-15", student_profile_image: "course_image_1.jpg" },
                { name: "Student 4", enroll_date: "2025-06-16", student_profile_image: "course_image_1.jpg" }
            ]
        },
        {
            title: "History",
            description: "History is the study of past events, particularly in human affairs.",
            cover_image: "course_image_1.jpg",
            profile_image: "course_image_1.jpg",
            lessons: [
                {
                    name: "Lesson 1: Ancient Civilizations",
                    start_date: "2025-06-22",
                    end_date: "2025-06-24"
                },
                {
                    name: "Lesson 2: Medieval Period",
                    start_date: "2025-06-25",
                    end_date: "2025-06-27"
                }
            ],
            students: [
                { name: "Student 5", enroll_date: "2025-06-22", student_profile_image: "course_image_1.jpg" },
                { name: "Student 6", enroll_date: "2025-06-23", student_profile_image: "course_image_1.jpg" }
            ]
        },
        {
            title: "Programming",
            description: "Programming teaches problem-solving and logic using modern coding languages.",
            cover_image: "course_image_1.jpg",
            profile_image: "course_image_1.jpg",
            lessons: [
                {
                    name: "Lesson 1: Introduction to Programming",
                    start_date: "2025-06-28",
                    end_date: "2025-06-30"
                },
                {
                    name: "Lesson 2: JavaScript Basics",
                    start_date: "2025-07-01",
                    end_date: "2025-07-03"
                }
            ],
            students: [
                { name: "Student 7", enroll_date: "2025-06-28", student_profile_image: "course_image_1.jpg" },
                { name: "Student 8", enroll_date: "2025-06-29", student_profile_image: "course_image_1.jpg" }
            ]
        },
        {
            title: "English",
            description: "English focuses on language skills, grammar, and literature.",
            cover_image: "course_image_1.jpg",
            profile_image: "course_image_1.jpg",
            lessons: [
                { name: "Lesson 1: Grammar Essentials", start_date: "2025-07-04", end_date: "2025-07-06" },
                { name: "Lesson 2: Reading Comprehension", start_date: "2025-07-07", end_date: "2025-07-09" }
            ],
            students: [
                { name: "Student 9", enroll_date: "2025-07-04", student_profile_image: "course_image_1.jpg" },
                { name: "Student 10", enroll_date: "2025-07-05", student_profile_image: "course_image_1.jpg" }
            ]
        },
        {
            title: "Art",
            description: "Art encourages creative expression through various mediums and styles.",
            cover_image: "course_image_1.jpg",
            profile_image: "course_image_1.jpg",
            lessons: [
                { name: "Lesson 1: Drawing Basics", start_date: "2025-07-10", end_date: "2025-07-12" },
                { name: "Lesson 2: Color Theory", start_date: "2025-07-13", end_date: "2025-07-15" }
            ],
            students: [
                { name: "Student 11", enroll_date: "2025-07-10", student_profile_image: "course_image_1.jpg" },
                { name: "Student 12", enroll_date: "2025-07-11", student_profile_image: "course_image_1.jpg" }
            ]
        },
        {
            title: "Geography",
            description: "Geography studies Earth's landscapes, environments, and places.",
            cover_image: "course_image_1.jpg",
            profile_image: "course_image_1.jpg",
            lessons: [
                { name: "Lesson 1: Continents and Oceans", start_date: "2025-07-16", end_date: "2025-07-18" },
                { name: "Lesson 2: Climate Zones", start_date: "2025-07-19", end_date: "2025-07-21" }
            ],
            students: [
                { name: "Student 13", enroll_date: "2025-07-16", student_profile_image: "course_image_1.jpg" },
                { name: "Student 14", enroll_date: "2025-07-17", student_profile_image: "course_image_1.jpg" }
            ]
        },
        {
            title: "Economics",
            description: "Economics is the study of production, consumption, and transfer of wealth.",
            cover_image: "course_image_1.jpg",
            profile_image: "course_image_1.jpg",
            lessons: [
                { name: "Lesson 1: Supply and Demand", start_date: "2025-07-22", end_date: "2025-07-24" },
                { name: "Lesson 2: Market Structures", start_date: "2025-07-25", end_date: "2025-07-27" }
            ],
            students: [
                { name: "Student 15", enroll_date: "2025-07-22", student_profile_image: "course_image_1.jpg" },
                { name: "Student 16", enroll_date: "2025-07-23", student_profile_image: "course_image_1.jpg" }
            ]
        },
        {
            title: "Biology",
            description: "Biology explores living organisms, their structure, function, and evolution.",
            cover_image: "course_image_1.jpg",
            profile_image: "course_image_1.jpg",
            lessons: [
                { name: "Lesson 1: Cell Biology", start_date: "2025-07-28", end_date: "2025-07-30" },
                { name: "Lesson 2: Genetics", start_date: "2025-07-31", end_date: "2025-08-02" }
            ],
            students: [
                { name: "Student 17", enroll_date: "2025-07-28", student_profile_image: "course_image_1.jpg" },
                { name: "Student 18", enroll_date: "2025-07-29", student_profile_image: "course_image_1.jpg" }
            ]
        },
        {
            title: "Philosophy",
            description: "Philosophy is the study of fundamental questions about existence, reason, and ethics.",
            cover_image: "course_image_1.jpg",
            profile_image: "course_image_1.jpg",
            lessons: [
                { name: "Lesson 1: Introduction to Philosophy", start_date: "2025-08-03", end_date: "2025-08-05" },
                { name: "Lesson 2: Moral Philosophy", start_date: "2025-08-06", end_date: "2025-08-08" }
            ],
            students: [
                { name: "Student 19", enroll_date: "2025-08-03", student_profile_image: "course_image_1.jpg" },
                { name: "Student 20", enroll_date: "2025-08-04", student_profile_image: "course_image_1.jpg" }
            ]
        },
        {
            title: "Music",
            description: "Music education covers rhythm, melody, instruments, and music theory.",
            cover_image: "course_image_1.jpg",
            profile_image: "course_image_1.jpg",
            lessons: [
                { name: "Lesson 1: Understanding Rhythm", start_date: "2025-08-09", end_date: "2025-08-11" },
                { name: "Lesson 2: Playing an Instrument", start_date: "2025-08-12", end_date: "2025-08-14" }
            ],
            students: [
                { name: "Student 21", enroll_date: "2025-08-09", student_profile_image: "course_image_1.jpg" },
                { name: "Student 22", enroll_date: "2025-08-10", student_profile_image: "course_image_1.jpg" }
            ]
        }
    ];
    return (
        <>
        <div className="content-body ">
        <div className="flex justify-between mb-5 items-center">
            <Breadcrumb paths={['Courses']} />
            <Button label={"Create Course"} variant={"primary"} styleClass={"hover:text-primary border-2 border-primary"} type={"button"} onClick={()=>{navigate('/professor/1/courses/new')}}/>
        </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 relative">
                {Courses.map((data) => {
                    return (
                        <>
                            <ProfCourseCard key={data.id} data={data}></ProfCourseCard>
                        </>
                    )
                })}
            </div>
        </div>
        </>
    )
}
