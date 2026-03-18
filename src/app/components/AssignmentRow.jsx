import {Button} from "./Button.jsx";
import {BadgeComponent} from "./BadgeComponent.jsx";

export const AssignmentRow = ({assignment}) => {
    return (
        <tr className="bg-white border-b border-gray-200">
            <th scope="row" className="px-6 py-4 font-medium text-primary-color whitespace-nowrap">
                {assignment.name}
            </th>
            <td className="px-6 py-4">
                {assignment.course}
            </td>
            <td className="px-6 py-4">
                {assignment.deadline}
            </td>
            <td className="px-6 py-4">
                {assignment.status !== "completed" ? (
                    <BadgeComponent label={"Completed"} variant={"secondary"} size={"s"}></BadgeComponent>
                ) :
                    <BadgeComponent label={"Pending"} variant={"primary"} size={"s"}></BadgeComponent>
                }
            </td>
        </tr>
    )
}