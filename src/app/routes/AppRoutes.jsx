import {Route, Routes} from "react-router-dom";
import {Layout} from "../components/Layout.jsx";

export const AppRoutes = () => {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<h1></h1>} />
            </Route>
        </Routes>
    )
}