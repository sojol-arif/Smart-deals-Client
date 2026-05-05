import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import RootLayout from './layouts/RootLayout.jsx'
import AllProducts from './components/AllProducts/AllProducts.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from './components/Home/Home.jsx'
import Register from './components/Register/Register.jsx'
import AuthProvider from './contexts/AuthProvider.jsx'
import MyProducts from './components/MyProducts/MyProducts.jsx'
import MyBids from './components/MyBids/MyBids.jsx'
import ProductDetails from './components/ProductDetails/ProductDetails.jsx'
import MyBid from './components/MyBid/MyBid.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true, 
        Component:Home
      },
      {
        path: 'allproducts',
        Component: AllProducts
      },
      {
        path: 'register',
        Component: Register
      },
      {
        path: 'myProducts',
        element: <MyProducts></MyProducts>
      },
      {
        path: 'mybids',
        element: <MyBids></MyBids>
      },
      {
        path: 'productDetails',
        loader: () => fetch('http://localhost:3000/products'),
        Component: ProductDetails
      },
      {
        path: 'productDetails/:id',
        loader: ({params}) => fetch(`http://localhost:3000/products/${params.id}`),
        Component: ProductDetails
      },
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
