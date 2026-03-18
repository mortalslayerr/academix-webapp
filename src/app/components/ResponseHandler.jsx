export const ResponseHandler = ({loading, error, dataToRender}) => {
    return (
        <>
            {
                loading ?
                    <p className={"text-center"}>Loading....</p>
                    :
                    error ?
                        <p className={"text-center"}>{error}</p>
                        :
                        dataToRender()
            }
        </>
    )
}