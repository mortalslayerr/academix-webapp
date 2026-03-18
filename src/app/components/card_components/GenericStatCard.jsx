import {ResponseHandler} from "../ResponseHandler.jsx";

export const GenericStatCard = ({loading,error,renderChart}) => {
    // const renderChart = () => {
    //  return(
    //    <>
    //  </>
    // )
    // }
    return (
        <>
        <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow ">
            <div className="card-body">
                <ResponseHandler
                    loading={loading}
                    error={error}
                    dataToRender={renderChart}
                />
            </div>
        </div>
        </>
    )
}