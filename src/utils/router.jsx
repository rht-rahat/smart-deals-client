import { Children, Component } from "react";
import { createBrowserRouter } from "react-router";
import RootLayout from "../layout/RootLayout";
import Home from "../components/Home/Home";
import AllProducts from "../components/AllProducts/AllProducts";
import Login from "../components/Login/Login";
import Register from "../components/Register/Register";
import ProductDetails from "../components/ProductDetails/ProductDetails";
import MyBids from "../components/MyBids/MyBids";
import PrivateRoutes from "../context/PrivateRoutes";
import CreateProduct from "../components/CreatePorduct/CreateProduct";
import MyProducts from "../components/MyProducts/MyProducts";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "allProducts",
        loader: () => fetch("http://localhost:3000/products").then(res => res.json()),
        Component: AllProducts,
        hydrateFallbackElement: "loading..."
      },
      {
        path: "product/:id",
        loader: ({params}) => fetch(`http://localhost:3000/products/${params.id}`).then(res => res.json()),
        Component: ProductDetails
      },
      {
        path: "myBids",
        element: <PrivateRoutes><MyBids /></PrivateRoutes>
      },
      {
        path: "myProducts",
        element: <PrivateRoutes><MyProducts /></PrivateRoutes>
      },
      {
        path: "createProduct",
        element: <PrivateRoutes><CreateProduct /></PrivateRoutes>
      }
    ],
  },
  {
    path: "/login",
    Component: Login
  },
  {
    path: "/register",
    Component: Register
  }
])