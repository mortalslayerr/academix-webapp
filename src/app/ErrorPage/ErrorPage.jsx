import {GenericStatusCard} from "../components/card_components/GenericStatusCard.jsx";
import {Button} from "../components/Button.jsx";

export const ErrorPage = () => {
    return (
        <>
            <GenericStatusCard status_code={"404"} message={"Page not found"}></GenericStatusCard>
            <GenericStatusCard  status_code={"404"} message={"Page not found"} image={"404-not-found.png"}></GenericStatusCard>

            <div className={"h-screen"}>
                <GenericStatusCard status_code={"404"} message={"Not Found"}/>
                <GenericStatusCard status_code={"400"} message={"Bad Request"}/>
                <GenericStatusCard status_code={"500"} message={"Internal Server Error"}/>
                <GenericStatusCard status_code={"403"} message={"Forbidden"}/>
                <GenericStatusCard status_code={"403"} message={"Forbidden"} icon_classes={"ri-error-warning-line"}/>

            </div>
        </>

    )
}