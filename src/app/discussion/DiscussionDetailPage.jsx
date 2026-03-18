import { useForm } from "react-hook-form";
import Profile from "../assets/profile-picture-5.jpg";
import { Input } from "../components/form_components/Input";
import { Button } from "../components/Button";
import { MessageCard } from "./components/MessageCard";
import { Breadcrumb } from "../components/common/Breadcrumb";

export const DiscussionDetailPage = () => {
    const { register } = useForm();
    return (
        <div className={"content-body"}>
            <div className='mb-5'>
                <Breadcrumb paths={['Discussions','General']} />
            </div>
        <MessageCard Image={Profile} Name={"Jeetu"} styleClass={""} Message={"Get started with an enterprise-level, professionally designed, fully responsive, and HTML semantic set of web pages, sections and over 400+ components crafted with the utility classes from Tailwind CSS and based on the Flowbite component library"}/>

        <MessageCard Image={Profile} Name={"You"} styleClass={"justify-start flex-row-reverse"} Message={"Get started with an enterprise-level, professionally designed, fully responsive, and HTML semantic set of web pages, sections and over 400+ components crafted with the utility classes from Tailwind CSS and based on the Flowbite component library"}/>

        <MessageCard Image={Profile} Name={"Harshita"} styleClass={""} Message={"Get started with an enterprise-level, professionally designed, fully responsive, and HTML semantic set of web pages, sections and over 400+ components crafted with the utility classes from Tailwind CSS and based on the Flowbite component library"}/>

        <MessageCard Image={Profile} Name={"You"} styleClass={"justify-start flex-row-reverse"} Message={"Get started with an enterprise-level, professionally designed, fully responsive, and HTML semantic set of web pages, sections and over 400+ components crafted with the utility classes from Tailwind CSS and based on the Flowbite component library"}/>

        <MessageCard Image={Profile} Name={"Sourav"} styleClass={""} Message={"Get started with an enterprise-level, professionally designed, fully responsive, and HTML semantic set of web pages, sections and over 400+ components crafted with the utility classes from Tailwind CSS and based on the Flowbite component library"}/>

        <MessageCard Image={Profile} Name={"You"} styleClass={"justify-start flex-row-reverse"} Message={"Get started with an enterprise-level, professionally designed, fully responsive, and HTML semantic set of web pages, sections and over 400+ components crafted with the utility classes from Tailwind CSS and based on the Flowbite component library"}/>


            <div className={"flex gap-4 items-center mb-5 w-full bg-white p-4 rounded-lg sticky bottom-0"}>
                <Input
                                        type="text"
                                        register={register}
                                        validationRules={{ required: "" }}
                                        label=""
                                        id="search"
                                        name="search"
                                        wrapperClassName="!gap-0 flex-auto"
                                        inputClassName="w-full border-2 border-gray-200"
                                        placeholder="Type your message here..."
                                        disabled={false}
                />
                <Button type={"submit"} variant={""} styleClass={" bg-primary hover:bg-white border-2 border-primary hover:text-primary text-white hover:border-primary hover:border-2 !px-4 !py-2"} label={""} loading={""} icon={"ri-send-plane-2-line text-xl"}/>
            </div>
        </div>
    )
}