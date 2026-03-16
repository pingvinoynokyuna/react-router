import { Navigate, Outlet } from "react-router-dom";

export const ProtectedRoute = () => {
    const isAuth = true;

    if (!isAuth) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
};