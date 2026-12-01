import {createBrowserRouter} from "react-router-dom"
import Home from "../pages/Home"
import Login from "../pages/Login"
import Register from "../pages/Register"
import Dashboard from "../components/dashboard/Dashboard"
import Protected_Route from "../protected-routes/Protected_Route"

 export const routes=createBrowserRouter([
    {
        path:"/",
        element:<Home/>
    },
    {
        path:"/login",
        element:<Login/>
    },
    {
        path:"/register",
        element:<Register/>
    },
    {
        path:"/dashboard",
        element:<Protected_Route>
            <Dashboard/>
        </Protected_Route>
    }
])