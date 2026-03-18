import { useNavigate } from "react-router-dom";

export const DiscussionCard = ({title, time}) => {
  const navigate = useNavigate();
  function redirectToDiscussionDetail() {
      navigate("/discussion/detail");
    }
    return (
        <div className={"flex flex-row bg-white items-center gap-5 rounded-lg border-2 border-gray-200 shadow-sm"} onClick={() => redirectToDiscussionDetail()}>
          <div className={"pt-4 pb-4 pl-3"}>
            <i className={"ri-hashtag text-primary text-4xl"}></i>
          </div>
          <div>
            <h2 className={"text-xl text-primary"}>{title}</h2>
            <div className={"text-gray-600 text-md"}>Last Message: {time}</div>
          </div>
        </div>
    )
}