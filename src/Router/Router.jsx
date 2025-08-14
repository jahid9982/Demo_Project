import { createBrowserRouter } from "react-router";
import About from "../Component/About/About";
import Cart from "../Component/Cart/Cart";
import Contact from "../Component/Contact/Contact";
import Home from "../Component/Home/Home";
import Main from "../Main/Main";
import LogeIn from "../Sheard/profile/LogeIn";
import Shop from "../Component/Shop/Shop";
import Register from "../Sheard/profile/Register";
import ErrorElement from "../Sheard/ErrorElement/ErrorElement";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Main></Main>,
        errorElement: <ErrorElement></ErrorElement>,
        children: [
            {
                path: "/",
                element: <Home></Home>,
            },
            {
                path: "/about",
                element: <About></About>,
            },
            {
                path: "/shop",
                element: <Shop></Shop>
            },
            {
                path: "/contact",
                element: <Contact></Contact>,
            },
            {
                path: "/cart",
                element: <Cart />,
            },

            {
                path: "/login",
                element: <LogeIn></LogeIn>
            },
            {
                path: "/register",
                element: <Register></Register>
            }
        ],
    }
]);

export default router;
