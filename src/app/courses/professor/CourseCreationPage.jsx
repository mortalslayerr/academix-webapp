import React from "react";
import { Input } from "../../components/form_components/Input";
import { UploadFile } from "../../components/UploadFile";
import { useForm } from "react-hook-form";
import { requiredValidation } from "../../utils/validations";
import { Select } from "../../components/form_components/Select";
import { Button } from "../../components/Button";
import { AllocationTabs } from "../componnents/AllocationTabs";
import { Breadcrumb } from "../../components/common/Breadcrumb";

export const CourseCreationPage = () => {
  const { register } = useForm();
  const options = [
    { "cmpn": "cmpn" },
    { "it": "it" }
  ];

  return (
    <div className="content-body">
      <div className="mb-5">
        <Breadcrumb paths={["Courses" , "Course Creation"]} />
      </div>

      <div className="flex flex-col gap-6">

        <Input
          name="course_name"
          id="course_name"
          type="text"
          register={register}
          validationRules={requiredValidation}
          label="Course Name"
          placeholder="e.g. Computer Science"
          wrapperClassName="!flex-col !items-start w-full font-medium"
        />

        <Input
          name="course_description"
          id="course_description"
          type="text"
          register={register}
          validationRules={requiredValidation}
          label="Course Description"
          placeholder="Description of course"
          wrapperClassName="!flex-col !items-start w-full font-medium "
        />

        <div>
          <h4 className="font-semibold text-xl text-gray-700">Course Banner</h4>
          <UploadFile type="file" />
        </div>

        <div>
          <h4 className="font-semibold text-xl mb-8 text-gray-700">Student Batches</h4>
          <Select
            label="Stream"
            validationRules={requiredValidation}
            register={register}
            options={options}
            placeHolder="Select a stream"
            name="Stream"
            wrapperClassName="flex-col !items-start w-full font-medium"
            selectClassName="bg-white"
          />
        </div>

        <Input
          register={register}
          validationRules={requiredValidation}
          name="number_of_batches"
          id="number_of_batches"
          type="number"
          label="Number of batches"
          wrapperClassName="flex-col !items-start w-full font-medium"
          placeholder={3}
        />

        <Input
          register={register}
          validationRules={requiredValidation}
          name="number_of_students_per_batche"
          id="number_of_students_per_batche"
          type="number"
          label="Number of students per batch"
          wrapperClassName="flex-col !items-start w-full font-medium"
          placeholder={22}
        />

        <div>
          <h4 className="font-semibold text-xl mb-8 text-gray-700">Batch Allocation</h4>
          <AllocationTabs />
        </div>
      </div>

      <div className="mt-10">
        <Button type="button" variant="primary" label="Create Course" styleClass="w-fit px-6 py-2 md:text-lg hover:text-primary border border-primary" />
      </div>
    </div>
  );
};
