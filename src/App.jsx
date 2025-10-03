import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import Home from "./components/Home";
import { CartContextProvider } from "./context/CartContext";
import Cart from "./components/Cart";

const App=()=>{

const router=createBrowserRouter([
  {
     path:"/",
     element:<MainLayout/>,
     children: ([{
       path: "/",
       element: <Home></Home>
     },
     {
       path: "/cart",
       element: <Cart></Cart>
     }

    ])
  }
])


  return (
    <>
<CartContextProvider>
  <RouterProvider router={router}>
    </RouterProvider>
    </CartContextProvider>
    
    </>
  )
}

export default App;