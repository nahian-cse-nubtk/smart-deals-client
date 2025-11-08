import { createBrowserRouter } from "react-router";
import Root from "../Components/Root/Root";
import Home from "../Pages/Home/Home";
import Register from "../Pages/Register/Register";
import AllProducts from "../Pages/AllProducts/AllProducts";
import ProductDetails from "../Components/ProdcutDetails/ProductDetails";
import MyBids from "../Pages/MyBids/MyBids";
import MyProducts from "../Pages/MyProducts/MyProducts";
import CreateProduct from "../Pages/CreateProduct/CreateProduct";
import PrivateRoute from "./PrivateRoute";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
        loader: async () => {
          const latestProductFetch = await fetch(
            "https://smart-deals-server-management.vercel.app/recent-products"
          );
          return latestProductFetch;
        },
        hydrateFallbackElement: <p>Loading....</p>,
      },
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "/allProducts",
        loader: async () => {
          const allProductsFetch = await fetch(
            "https://smart-deals-server-management.vercel.app/products",
            {
              headers: {
                authorization: `Bearer ${localStorage.getItem("token")}`,
              },
            }
          );
          return allProductsFetch;
        },
        Component: AllProducts,
        hydrateFallbackElement: <p>Loading...</p>,
      },
      {
        path: "/allProducts/:id",

        loader: async ({ params }) => {
          const singleProductFetch = await fetch(
            `https://smart-deals-server-management.vercel.app/products/${params.id}`
          );
          return singleProductFetch;
        },
        element: (
          <PrivateRoute>
            <ProductDetails></ProductDetails>
          </PrivateRoute>
        ),
        hydrateFallbackElement: <p>Loading...</p>,
      },
      {
        path: "/myBids",
        element: (
          <PrivateRoute>
            <MyBids></MyBids>
          </PrivateRoute>
        ),
      },
      {
        path: "/myProducts",
        element: (
          <PrivateRoute>
            <MyProducts></MyProducts>
          </PrivateRoute>
        ),
      },
      {
        path: "/createProduct",
        Component: CreateProduct,
      },
    ],
  },
]);

export default router;
