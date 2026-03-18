import React from 'react';
import { AssignmentData } from "../Student/data/assignment_data/AssignmentData.jsx";
import { useParams } from "react-router-dom";
import { GenericCardComponent } from "./card_components/GenericCardComponent.jsx";

export const AssignmentCard = ({ selectedCourse, deadlineSortOrder, selectedStatus }) => {
    const { id } = useParams();
    let filtered = AssignmentData;

    if (id) {
        let courseAssignments = filtered.filter(item => item.course_id == id);

        const statusOrder = {
            'Submitted': 0,
            'Not Submitted': 1,
        };

        courseAssignments.sort((a, b) => statusOrder[b.status] - statusOrder[a.status]);
        filtered = courseAssignments;
    } else {
        if (selectedCourse) {
            filtered = filtered.filter(a => a.course === selectedCourse);
        }

        if (selectedStatus) {
            filtered = filtered.filter(a => a.status === selectedStatus);
        }

        if (deadlineSortOrder === 'asc') {
            filtered.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
        } else if (deadlineSortOrder === 'desc') {
            filtered.sort((a, b) => new Date(b.deadline) - new Date(a.deadline));
        }
    }

    return (
        <div className="flex flex-col gap-4 items-stretch w-full">
            {filtered.map((assignment, index) => {
                const normalizedAssignment = {
                    id: assignment.id,
                    title: assignment.title,
                    secondary_data: assignment.course,
                    course_id: assignment.course_id,
                    date: assignment.deadline,
                    value: assignment.status,
                    status: assignment.status,
                    layout: "assignment"
                };
                console.log(normalizedAssignment);
                return (
                    <GenericCardComponent key={index} data={normalizedAssignment} layout="assignment" />
                );
            })}
        </div>
    );
};
