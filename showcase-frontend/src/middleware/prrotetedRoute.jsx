// import { Navigate, Outlet } from "react-router-dom";
// import Cookies from "js-cookie";

// const ProtectedRoute = () => {
//   const token = Cookies.get("token");

//   if (!token) {
//     return <Navigate to="/login" replace />;
//   }

//   return <Outlet />;
// };

// export default ProtectedRoute;

// import { Navigate, Outlet } from "react-router-dom";
// import Cookies from "js-cookie";
// import { jwtDecode } from "jwt-decode";

// const AdminRoute = () => {
//   const token = Cookies.get("token");

//   if (!token) {
//     return <Navigate to="/login" replace />;
//   }

//   try {
//     const decoded = jwtDecode(token);

//     if (decoded.role !== "admin") {
//       return <Navigate to="/dashboard" replace />;
//     }

//     return <Outlet />;
//   } catch (error) {
//     return <Navigate to="/login" replace />;
//   }
// };

// export default AdminRoute;
