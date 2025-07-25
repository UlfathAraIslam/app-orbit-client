import {createBrowserRouter} from"react-router";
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


export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index:true,
        Component:Home
      },
      {
        path:'/products',
        Component:Products
      },
    ]
  },
  {
    path:'/',
    Component: AuthLayout,
    children:[
      {
        path:'login',
        Component: Login,
      },
      {
        path:'register',
        Component: Register,
      }
    ]
  },
  {
    path:'/dashboard',
    element:<PrivateRoute>
      <DashboardLayout></DashboardLayout>
    </PrivateRoute>,
    children:[
      {
        path:'myProfile',
        Component:MyProfile,
      },
      {
        path:'addProduct',
        Component:AddProduct,
      },
      {
        path:'myProduct',
        Component:MyProducts,
      },
      {
      path: "update-product/:id",
      Component: UpdateProduct,
    },
    ]

  },
  {
    path:'*',
    Component: Error,
  }
]);