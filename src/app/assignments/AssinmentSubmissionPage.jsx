import React from 'react'
import { Button } from '../components/Button'
import { UploadFile } from '../components/UploadFile'
import { Breadcrumb } from '../components/common/Breadcrumb'

export const AssinmentSubmissionPage = () => {
return (
<div className='content-body'>
    <div className='flex flex-col gap-4 items-start'>
        <Breadcrumb paths={["Assignments","Submission"]}/>
        <div className='flex flex-col gap-4 items-start'>
            <h4 className='text-2xl font-bold mt-8'>Instructions</h4>
            <p className="text-xl font-base mt-2">
                Please submit your assignment in PDF format. Ensure your name and student ID are clearly visible on the
                first page.</p>
            <p className="text-xl font-base mt-0">Late submission not allowed.</p>
        </div>
        <div className='flex flex-col items-start w-full'>
            <h4 className='text-2xl font-bold mt-8'>Submission</h4>
            <UploadFile type="file" />
            <div className="w-full flex justify-end">
                <Button type="submit" variant="primary" styleClass="mt-10 hover:text-primary border-2 border-primary font-medium text-xl"
                    label="Submit Assignment" />
            </div>
        </div>
    </div>
</div>
)
}
