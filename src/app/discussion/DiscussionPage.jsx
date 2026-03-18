import { useForm } from "react-hook-form";
import { Input } from "../components/form_components/Input";
import { DiscussionCard } from "./components/DiscussionCard";
import { Button } from "../components/Button";
import { Breadcrumb } from "../components/common/Breadcrumb";

export const DiscussionPage = () => {
    const { register, handleSubmit } = useForm();
    const searchedContent = async (data) => {
      console.log(data);
    }

  return (
    <div className={"content-body"}>
        <div className='mb-5'>
                    <Breadcrumb paths={['Discussions']} />
        </div>
        <div>
            <form onSubmit={handleSubmit(searchedContent)} className={"mb-5 flex gap-3"}>
              <Input
                        type="text"
                        register={register}
                        validationRules={{ required: "" }}
                        label=""
                        id="search"
                        name="search"
                        wrapperClassName="!gap-0 flex-auto"
                        inputClassName="w-full border-2 border-gray-200"
                        placeholder="Search"
                        disabled={false}
            />
            <Button type={"submit"} variant={""} styleClass={"bg-white hover:!bg-primary hover:!text-white !text-primary"} label={""} loading={""} icon={"text-xl ri-search-line"}/>
            </form>
        </div>
        <h1 className={"text-primary md:text-2xl text-xl mb-5"}>All Discussions</h1>
        <div className={"flex flex-col gap-3 mb-5"}>
          <DiscussionCard title={"General"} time={"2h ago"}/>
          <DiscussionCard title={"General"} time={"8h ago"}/>
          <DiscussionCard title={"General"} time={"5h ago"}/>
          <DiscussionCard title={"General"} time={"4h ago"}/>
          <DiscussionCard title={"General"} time={"3h ago"}/>
          <DiscussionCard title={"General"} time={"1h ago"}/>
        </div>
    </div>
  )
}