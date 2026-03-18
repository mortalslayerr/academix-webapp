import {StudentDetailCard} from "./components/StudentDetailCard.jsx";

export const StudentDetailPage = () => {
    const student =[
        {
            name:"Student Name 1",
            email:"Student Email 1",
            joined_date:"",
            city:"San Francisco",
            state:"San Francisco",
            avatar:"course_image_1",
        },
        {
            name:"Student Name 2",
            email:"Student Email 2",
            joined_date:"02 Jun 25",
            city:"San Francisco",
            state:"San Francisco",
            avatar:"course_image_2",
        },
        {
            name:"Student Name 3",
            email:"Student Email 3",
            joined_date:"",
            city:"San Francisco",
            state:"San Francisco",
            avatar:"course_image_3",
        },
        {
            name:"Student Name 4",
            email:"Student Email 4",
            joined_date:"",
            city:"San Francisco",
            state:"San Francisco",
            avatar:"course_image_4",
        },
        {
            name:"Student Name 5",
            email:"Student Email 5",
            joined_date:"",
            city:"San Francisco",
            state:"San Francisco",
            avatar:"course_image_1",
        },
    ]
    return (
        <div className="content-body">
            {
                student.map(student => {
                    return (
                            <div className="flex flex-col mt-5">
                                <StudentDetailCard student={student}></StudentDetailCard>
                            </div>
                    )
                })
            }
        </div>
    )
}