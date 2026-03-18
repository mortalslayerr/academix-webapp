import {AssignmentRow} from "./AssignmentRow.jsx";

export const AssignmentTable = ({selectedCourse,deadlineSortOrder,selectedStatus}) => {
    const assignments = [
        {
            name: 'Assignment 1',
            course: 'Math',
            deadline: '2025-06-10',
            status: 'Submitted'
        },
        {
            name: 'Assignment 2',
            course: 'Physics',
            deadline: '2025-06-12',
            status: 'Not Submitted'
        },
        {
            name: 'Assignment 3',
            course: 'Biology',
            deadline: '2025-06-12',
            status: 'Submitted'
        }
    ];

    let filtered = assignments;
    if(selectedCourse){
        filtered = filtered.filter(a=>a.course === selectedCourse);
    }

    if(selectedStatus){
        filtered = filtered.filter(a=>a.status === selectedStatus);
    }

    if(deadlineSortOrder === 'asc'){
        filtered.sort((a,b)=>new Date(a.deadline)-new Date(b.deadline));
    }else if(deadlineSortOrder === 'desc'){
        filtered.sort((a,b)=>new Date(b.deadline)-new Date(a.deadline));
    }


    return (
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
            <table className="w-full text-base text-left rtl:text-right divide-y divide-gray-200">
                <thead className="text-s">
                <tr>
                    <th scope="col" className="px-8 py-4">
                        Assignment
                    </th>
                    <th scope="col" className="px-8 py-4">
                        Course
                    </th>
                    <th scope="col" className="px-8 py-4">
                        Deadline
                    </th>
                    <th scope="col" className="px-8 py-4">
                        Status
                    </th>
                </tr>
                </thead>
                <tbody>
                {
                    filtered.map((assignment,index)=>(
                        <tr key={index}>
                            <td className="px-8 py-4">{assignment.name}</td>
                            <td className="px-8 py-4">{assignment.course}</td>
                            <td className="px-8 py-4">{assignment.deadline}</td>
                            <td className="px-8 py-4">{assignment.status}</td>
                        </tr>
                    ))
                }
                </tbody>
            </table>
        </div>

    )
}