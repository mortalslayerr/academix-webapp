import {Link} from "react-router-dom";

export const StudentCourseCard = ({ data }) => {
    // const slugify = (text) => {
    //     return text.toString().toLowerCase()
    //         .replace(/\s+/g, '-')           // Replace spaces with -
    //         .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
    //         .replace(/\-\-+/g, '-')         // Replace multiple - with single -
    //         .replace(/^-+/, '')             // Trim - from start of text
    //         .replace(/-+$/, '');            // Trim - from end of text
    // }
    // data.slugify_title = `${slugify(data.title)}`
    // console.log(data);
    return (
        <div className="bg-white border border-gray-200 rounded-lg shadow">
            <Link to={`${data.id}`} className="block">
                <div>
                    <img
                        className="rounded-t-lg h-60 w-full object-fill"
                        src={`/assets/Images/${data.course_image}`}
                        alt={data.title}
                    />
                    <div className="p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <h5 className="text-left md:text-xl text-lg font-bold text-primary break-words itesm-center">
                                    {data.title.length > 17 ? data.title.substring(0, 17) + "..." : data.title}
                                </h5>
                            </div>
                            <div className="font-bold">
                                <p className="md:text-sm text-xs  text-secondary">
                                    {data.prof_name}
                                </p>
                            </div>
                        </div>
                        <div className="flex mt-3 md:text-sm text-xs font-medium justify-between">
                            <div>
                                <i className="ri-book-2-line text-secondary mr-1" ></i>
                                <span className="text-primary">{data.total_lessons} lessons</span>
                            </div>
                            <div>
                                <i className="ri-team-line  text-secondary mr-1"></i>
                                <span className="text-primary">{data.total_students} students</span>
                            </div>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
};


