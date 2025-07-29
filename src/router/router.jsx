import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home/Home";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Authentication/Login/Login";
import Register from "../pages/Authentication/Register/Register";
import Error from "../pages/Error/Error";
import DashboardLayout from "../layouts/DashboardLayout";
import PrivateRoute from "../routes/PrivateRoute";
import MyProfile from "../pages/Dashboard/MyProfile/MyProfile";
import AddProduct from "../pages/Dashboard/AddProduct/AddProduct";
import MyProducts from "../pages/Dashboard/MyProducts/MyProducts";
import Products from "../pages/Products/Products";
import UpdateProduct from "../pages/Dashboard/MyProducts/UpdateProduct";
import ProductReviewQueue from "../pages/Dashboard/Moderator/ProductReviewQueue";
import ReportedContents from "../pages/Dashboard/Moderator/ReportedContents";
import ManageUsers from "../pages/Dashboard/Admin/ManageUsers";
import ProductDetails from "../pages/shared/ProductDetails";
import Statistics from "../pages/Dashboard/Admin/Statistics";
import ManageCoupons from "../pages/Dashboard/Admin/Coupon/ManageCoupons";

export const router = createBrowserRouter([
  //Root 
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/products",
        Component: Products,
      },
      {
        path: "/products/:id",
        element: (
          <PrivateRoute>
            <ProductDetails/>
          </PrivateRoute>
        )
      },
    ],
  },

  //Authentication
  {
    path: "/",
    Component: AuthLayout,
    children: [
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
    ],
  },

  //Dashboard
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout></DashboardLayout>
      </PrivateRoute>
    ),
    children: [
      // Shared Route - available for all logged-in users
      {
        path: "myProfile",
        Component: () => (
          <PrivateRoute>
            <MyProfile />
          </PrivateRoute>
        ),
      },
      {
        path: "addProduct",
        Component: () => (
          <PrivateRoute>
            <AddProduct />
          </PrivateRoute>
        ),
      },
      {
        path: "myProduct",
        Component: () => (
          <PrivateRoute>
            <MyProducts />
          </PrivateRoute>
        ),
      },
      {
        path: "update-product/:id",
        Component: () => (
          <PrivateRoute>
            <UpdateProduct />
          </PrivateRoute>
        ),
      },
      // Moderator Routes
      {
        path: "reviewProducts",
        Component: () => (
          <PrivateRoute role="moderator">
            <ProductReviewQueue />
          </PrivateRoute>
        ),
      },
      {
        path: "reportedContents",
        Component: () => (
          <PrivateRoute role="moderator">
            <ReportedContents />
          </PrivateRoute>
        ),
      },
      //admin role
      //manageUsers
      {
        path: "manageUsers",
        Component: () => (
          <PrivateRoute role="admin">
            <ManageUsers />
          </PrivateRoute>
        ),
      },
            // manageCoupon
      {
        path: "manageCoupon",
        Component: () => (
          <PrivateRoute role="admin">
            <ManageCoupons/>
          </PrivateRoute>
        ),
      },
      //statistics
      {
        path: "statistics",
        Component: () => (
          <PrivateRoute role="admin">
            <Statistics/>
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "*",
    Component: Error,
  },
]);
