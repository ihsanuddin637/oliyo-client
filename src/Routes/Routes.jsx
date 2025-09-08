import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import Home from "../Page/Home/Home";
import AuthLayout from "../Layouts/AuthLayout";
import SignIn from "./../Page/SignIn/SignIn";
import SignUp from "./../Page/SignUp/SignUp";
import DashboardLayout from "../Layouts/DashboardLayout";
import PrivateRoute from "./PrivateRoute";
import AddPost from "../Page/Dashboard/Admin/ProductManagement/ProductManagement";
import ProductManagement from "../Page/Dashboard/Admin/ProductManagement/ProductManagement";
import Overview from "../Page/Dashboard/Admin/Overview/Overview";
import Women from "../Page/Women/Women";
import Men from "../Page/Men/Men";
import Kids from "../Page/Kids/Kids";
import Puja from "../Page/Puja/Puja";
// import AdminRoute from "./AdminRoute";
// import PrivateRoute from "./PrivateRoute";
// import ClientRoute from "./ClientRoute";
// import ClientProfile from "./../Page/Dashboard/Client/ClientProfile/ClientProfile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "/:mainCategory", Component: Women },
      { path: "/:mainCategory", Component: Men },
      { path: "/:mainCategory", Component: Kids },
      { path: "/:mainCategory", Component: Puja },
    ],
  },
  {
    path: "/auth",
    Component: AuthLayout,
    children: [
      { path: "/auth/sign-In", Component: SignIn },
      { path: "/auth/sign-Up", Component: SignUp },
    ],
  },
  {
    path: "/dashboard",
    Component: DashboardLayout,
    children: [
      {
        path: "overview",
        element: (
          <PrivateRoute>
            {/* <AdminRoute> */}
            <Overview></Overview>
            {/* </AdminRoute> */}
          </PrivateRoute>
        ),
      },
      {
        path: "overview",
        element: (
          <PrivateRoute>
            {/* <AdminRoute> */}
            <Overview></Overview>
            {/* </AdminRoute> */}
          </PrivateRoute>
        ),
      },
      {
        path: "overview",
        element: (
          <PrivateRoute>
            {/* <AdminRoute> */}
            <Overview></Overview>
            {/* </AdminRoute> */}
          </PrivateRoute>
        ),
      },
      {
        path: "product-management",
        element: (
          <PrivateRoute>
            {/* <AdminRoute> */}
            <ProductManagement></ProductManagement>
            {/* </AdminRoute> */}
          </PrivateRoute>
        ),
      },
      // {
      //   path: "manage-users",
      //   element: (
      //     <PrivateRoute>
      //       <AdminRoute>
      //         <ManageUsers></ManageUsers>
      //       </AdminRoute>
      //     </PrivateRoute>
      //   ),
      // },
    ],
  },
]);
