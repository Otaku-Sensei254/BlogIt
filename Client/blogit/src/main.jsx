import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
} from "react-router-dom";
import Home from './pages/Home.jsX';
import CreatePost from './pages/CreatePost.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Register from './pages/Register.jsx';
import Login from './pages/Login.jsx';
import SinglePost from './pages/SinglePost.jsx';


const Layout =()=>{
  return(
    <>
    <Navbar/>
    <Outlet/>
    <Footer/>
    </>
  )
}
const router = createBrowserRouter([
  {
    path:"/",
    element:<Layout/>,
    children:[
      {
        path:"/create-post",
        element:<CreatePost/>
      },
      {
        path:"/single-post",
        element:<SinglePost/>
      },
      {
        path:"/",
        element:<Home/>
      },
    ]
    
  },
  {
    path:"/register",
    element:<Register/>
  },
  {
    path:"/login",
    element:<Login/>
  },
 

]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
  <RouterProvider router={router} /> 
   </StrictMode>,
)
