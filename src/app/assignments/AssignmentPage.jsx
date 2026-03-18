
import React, { useState } from 'react';
import { AssignmentCard } from '../components/AssignmentCard';
import { useParams } from "react-router-dom";
import { Breadcrumb } from '../components/common/Breadcrumb';

export const AssignmentPage = ({ courses = [], deadlines = [], status = [] }) => {
    const [showCourseDropdown, setShowCourseDropdown] = useState(false);
    const [showDeadlineDropdown, setShowDeadlineDropdown] = useState(false);
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);

    const [selectedCourse, setSelectedCourse] = useState(null);
    const [deadlineSortOrder, setDeadlineSortOrder] = useState(null);
    const [selectedStatus, setSelectedStatus] = useState(null);

    const { id } = useParams();

    return (
        <>
            <div className={` ${!id ? 'content-body' : ""} flex flex-col items-start`}>

                {!id && 
                    (
                        <div>
                            <Breadcrumb paths={['Assignments']}></Breadcrumb>
                        </div>
                    )
                }


                {/* Filters */}
                {!id && (
                    <div className="flex flex-row mt-8 justify-between gap-4">
                        {/* Course Filter */}
                        <div>
                            <button
                                onClick={() => setShowCourseDropdown(!showCourseDropdown)}
                                className="text-white bg-primary font-medium rounded-lg text-lg px-5 py-2.5 text-center inline-flex items-center"
                                type="button"
                            >
                                Course
                                <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                                     fill="none" viewBox="0 0 10 6">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"
                                          strokeWidth="2" d="m1 1 4 4 4-4" />
                                </svg>
                            </button>

                            {showCourseDropdown && (
                                <div className="absolute mt-2 z-10 bg-white divide-y divide-gray-100 rounded-lg shadow w-44">
                                    <ul className="py-2 text-lg text-gray-700">
                                        {["Math", "Physics", "Biology"].map((course) => (
                                            <li key={course}>
                                                <button
                                                    onClick={() => setSelectedCourse(course)}
                                                    className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                                                >
                                                    {course}
                                                </button>
                                            </li>
                                        ))}
                                        <li>
                                            <button
                                                onClick={() => {
                                                    setSelectedCourse(null);
                                                    setShowCourseDropdown(false);
                                                }}
                                                className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                                            >
                                                All Courses
                                            </button>
                                        </li>
                                    </ul>
                                </div>
                            )}
                        </div>

                        {/* Deadline Filter */}
                        <div>
                            <button
                                onClick={() => setShowDeadlineDropdown(!showDeadlineDropdown)}
                                className="text-white bg-primary font-medium rounded-lg text-lg px-5 py-2.5 text-center inline-flex items-center"
                                type="button"
                            >
                                Deadline
                                <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                                     fill="none" viewBox="0 0 10 6">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"
                                          strokeWidth="2" d="m1 1 4 4 4-4" />
                                </svg>
                            </button>

                            {showDeadlineDropdown && (
                                <div className="absolute mt-2 z-10 bg-white divide-y divide-gray-100 rounded-lg shadow w-44">
                                    <ul className="py-2 text-lg text-gray-700">
                                        <li>
                                            <button
                                                onClick={() => setDeadlineSortOrder("asc")}
                                                className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                                            >
                                                Ascending
                                            </button>
                                        </li>
                                        <li>
                                            <button
                                                onClick={() => setDeadlineSortOrder("desc")}
                                                className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                                            >
                                                Descending
                                            </button>
                                        </li>
                                    </ul>
                                </div>
                            )}
                        </div>

                        {/* Status Filter */}
                        <div>
                            <button
                                onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                                className="text-white bg-primary font-medium rounded-lg text-lg px-5 py-2.5 text-center inline-flex items-center"
                                type="button"
                            >
                                Status
                                <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                                     fill="none" viewBox="0 0 10 6">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"
                                          strokeWidth="2" d="m1 1 4 4 4-4" />
                                </svg>
                            </button>

                            {showStatusDropdown && (
                                <div className="absolute mt-2 z-10 bg-white divide-y divide-gray-100 rounded-lg shadow w-44">
                                    <ul className="py-2 text-lg text-gray-700">
                                        <li>
                                            <button
                                                onClick={() => setSelectedStatus("Submitted")}
                                                className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                                            >
                                                Submitted
                                            </button>
                                        </li>
                                        <li>
                                            <button
                                                onClick={() => setSelectedStatus("Not Submitted")}
                                                className="block px-4 py-2 hover:bg-gray-100 w-full text-left"
                                            >
                                                Not Submitted
                                            </button>
                                        </li>
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Assignment Cards Section */}
                <div className={`w-full ${id ? "" : "w-full mt-10"}`}>
                    <AssignmentCard
                        selectedCourse={selectedCourse}
                        deadlineSortOrder={deadlineSortOrder}
                        selectedStatus={selectedStatus}
                    />
                </div>
            </div>
        </>
    );
};

