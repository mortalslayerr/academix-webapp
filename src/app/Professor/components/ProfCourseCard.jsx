import {Button} from "../../components/Button.jsx";

export const ProfCourseCard = ({data,key}) => {
    return (
        <div className="">
            <div className=" w-full object-cover bg-white border border-gray-200 rounded-lg shadow-sm">
                {key}
                {/*profile and cover image*/}
                <div className="relative w-full">
                    <img
                        className="w-full h-48 object-cover rounded-t-lg"
                        // src={`../assets/Images/${data.cover_image}`}
                        src={`../../../../assets/Images/${data.cover_image}`}
                        alt="cover"
                    />
                    <img
                        className="absolute bottom-[-50px] left-4 z-10 rounded-full w-24 h-24 border-2 border-white dark:border-gray-800"
                        src={`../../../../assets/Images/${data.profile_image}`}
                        alt="profile"
                    />
                </div>
                {/*primary data*/}
                <div className="p-5 ml-1 mt-12 text-left">
                    {/*title*/}
                    <a href="#">
                        <h5 className="text-xl font-bold tracking-tight  text-gray-900 dark:text-gray-800">{data.title.length > 15 ? data.title.substring(0,15) + "..." : data.title}</h5>
                    </a>
                    {/*desc*/}
                    <p className="font-normal text-gray-700 dark:text-gray-400">{data.description.length > 30 ? data.description.substring(0, 30) + "..." : data.description}</p>
                    {/*secondary data*/}
                    <div className="flex mt-2 text-sm font-medium mb-4">
                        <div className="w-3/4 flex items-center gap-1 justify-start">
                            <div className="mr-8">
                                <i className="ri-book-2-line text-secondary mr-1" ></i>
                                <span className="text-primary">{data.lessons.length} lessons</span>
                            </div>
                            <div>
                                <i className="ri-team-line  text-secondary mr-1"></i>
                                <span className="text-primary">{data.students.length} students</span>
                            </div>
                        </div>
                    </div>
                    {/*Action buttons*/}
                    <div className="flex items-center justify-between mx-auto">
                        {/*stacked students*/}
                        <div className="flex -space-x-4 rtl:space-x-reverse">
                            <img className="w-8 h-8 border-2 border-white dark:border-gray-800 rounded-full "
                                 src={`../../../../assets/Images/course_image_1.jpg`} alt=""/>
                            <img className="w-8 h-8 border-2 border-white dark:border-gray-800 rounded-full "
                                 src={`../../../../assets/Images/course_image_1.jpg`} alt=""/>
                            <img className="w-8 h-8 border-2 border-white dark:border-gray-800 rounded-full "
                                 src={`../../../../assets/Images/course_image_1.jpg`} alt=""/>
                            {/*Add student to course button*/}
                            <div className="w-8 h-8 text-white bg-secondary border-2  border-white dark:border-gray-800 rounded-full flex items-center justify-center">
                                <i className="ri-add-line"></i>
                            </div>
                        </div>
                        {/*Actions*/}
                        <div>
                            <Button type={"button"} variant={"primary"} label={"View Course"} styleClass={"my-auto me-0 mb-0 border-2 hover:bg-secondary-100 hover:text-primary hover:border-primary"}></Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}