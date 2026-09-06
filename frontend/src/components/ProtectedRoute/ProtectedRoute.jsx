import { Navigate, Outlet } from "react-router-dom";

import { getAuthSession } from "../../services/storage/authStorage";


function ProtectedRoute() {

    const authSession = getAuthSession();


    if (!authSession?.token || !authSession?.user) {

        return (
            <Navigate
                to="/login"
                replace
            />
        );

    }


    return <Outlet />;
}


export default ProtectedRoute;