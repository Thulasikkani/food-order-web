import Body from "./Body";
import Navbar from "./Navbar";
import Contact from "./Contact";
import About from "./About";
import Cart from "./Cart";
import Restaurent from "./Restaurent";
import Error  from "./Error";
import { createBrowserRouter,Outlet } from "react-router";
import { RouterProvider } from "react-router/dom";
import appStore from "../constant/appStore";
import { Provider } from "react-redux";
import Footer from "./Footer";
import Paymentsuccess from "./Paymentsuccess";

let Applayout = () => {
    return (
        <div>
            <Provider store={appStore}>
            <Navbar />
            <Outlet />
            <Footer />
            </Provider>
        </div>
    )
}
const router = createBrowserRouter([
    {
        path: "/",
        element: <Applayout />,
        children: [{
            path: "/",
            element: <Body />,
        },
        {
            path: "/contact",
            element: <Contact />,
        },
        {
            path: "/about",
            element: <About />,
        },
        {
            path: "/cart",
            element: <Cart />,
        },
        {
            path:"/:id",
            element:<Restaurent/>
        },
        {
            path:"/paymentsuccess",
            element:<Paymentsuccess/>
        }
    ],
    errorElement:<Error/>,
    },

]);

//https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=11.01020&lng=76.97010&restaurantId=737927&catalog_qa=undefined&submitAction=ENTER
//https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=11.01020&lng=76.97010&restaurantId=50314&catalog_qa=undefined&submitAction=ENTER

function App() {
    return <div>
        <RouterProvider router={router} />
    </div>

}

export default App;