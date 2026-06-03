import { createBrowserRouter, Navigate } from "react-router-dom";
import Register from "../features/auth/pages/Register";
import App from "./App";
import Login from "../features/auth/pages/Login";
import CreateProduct from "../features/Products/pages/CreateProduct";
import Dashboard from '../features/Products/Pages/Dashboard'
import Protected from "../features/auth/Components/Protected";
import Home from "../features/Products/Pages/Home";
import ProductDetail from "../features/Products/Pages/ProductDetail";
import SellerProductDetails from "../features/Products/Pages/SellerProductDetails";
import Cart from '../features/Cart/Pages/Cart'
import AppLayout from "../app/AppLayout";
export const routes = createBrowserRouter([
   
   
    {
        path: '/register',
        element: <Register />,
    },{
        path: '/login',
        element: <Login />,
    },
    {
    element:<AppLayout />,

    children:[
     {
        path:'/',
        element:<Home />,
       
    },
    {

        path:'/product/:productId',
        element:<ProductDetail />

    },
    
    
    {
        path: '/seller',
        children:[
            {
                path:'/seller/create-product',
                 element: <Protected role="seller" >
                            <CreateProduct />
                        </Protected>
                    
            },{
                path:'/seller/dashboard',
                 element: <Protected role="seller" >
                            <Dashboard />
                        </Protected>
            },
                    {
                        path: "/seller/product/:productId",
                        element: <Protected role="seller" >
                            <SellerProductDetails />
                        </Protected>
                    }
           
        ]
       
    },
    {
        path:'/cart',
        element:<Protected><Cart /></Protected>
    }]}
])
