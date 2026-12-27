
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { logout } from "../../../services/operations/authAPI";

function PrivateRoute({ children }) {
    const { token } = useSelector((state) => state.auth);
    const { user } = useSelector((state) => state.profile);
    const { adminData } = useSelector((state) => state.admin);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const isMaintenanceMode = adminData?.maintenanceMode === true;
    const isAdmin = user?.accountType === "Admin";

    useEffect(() => {
        if (token && isMaintenanceMode && !isAdmin) {
            dispatch(logout(navigate));
        }
    }, [token, isMaintenanceMode, isAdmin, dispatch, navigate]);

    // User is not authenticated
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // Maintenance mode is ON
    if (isMaintenanceMode && !isAdmin) {
        return <Navigate to="/maintenance-mode" replace />;
    }

    // Admin or normal authenticated user
    return children;
}

export default PrivateRoute;
