import React, { useState } from "react";
import { Button } from "../../components/Button";
import { Input } from "../../components/form_components/Input";
import { useForm } from "react-hook-form";
import { Table } from "../../components/common/Table";

export const AllocationTabs = ()=>{
    const students = [
        {
            name: 'John Doe',
            id: 'CSA016',
            stream: 'CMPN',
            batch: 'A'
        },
        {
            name: 'John Doe',
            id: 'CSA016',
            stream: 'CMPN',
            batch: 'A'
        },
        {
            name: 'John Doe',
            id: 'CSA016',
            stream: 'CMPN',
            batch: 'A'
        },
    ]
    const [selectedTab,setSelectedTab] = useState("automatic");
    const {register} = useForm();
    return(
        <>
            <div class=" w-full mb-6 rounded-full bg-gray-100 dark:border-gray-700">
                <ul class="w-full flex items-center text-base font-medium text-center" id="allocation-tab">
                    <li class={`${selectedTab === 'automatic' ? 'bg-[#fff] rounded-full m-1' : ''} w-1/2`}>
                        <button class="p-3 w-full" id="profile-tab" type="button" onClick={()=>setSelectedTab("automatic")}>Automatic Allocation</button>
                    </li>
                    <li className={`${selectedTab === 'manual' ? 'bg-[#fff] rounded-full m-1' : ''} w-1/2`}>
                        <button class="p-3 w-full" id="dashboard-tab"type="button" onClick={()=>setSelectedTab("manual")}>Manual Allocation</button>
                    </li>
                </ul>
            </div>
            <Button type="button" variant={"secondary"} label={"Create Batches"} styleClass="w-fit mb-6 ml-2 hover:text-secondary border border-secondary"/>
           {selectedTab === 'manual' && (<><Input name={"search"} id={"search"} placeholder={"Search student by name"} type={"search"} inputClassName="bg-gray-100" wrapperClassName="flex-row-reverse !justify-end" label={<Button icon="ri-search-line text-gray-400" styleClass="bg-gray-100" label={""} type={"button"} />} register={register}/>
            <div className="mt-6 ml-2">
                 <Table rows={students} headings={['Name','Id','Stream','Batch']}/>
            </div></>) }
        </>
    );
}