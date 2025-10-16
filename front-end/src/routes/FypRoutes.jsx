import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Registeration from "../page/register/Registeration";
import Login from "../page/login/Login";

function FypRoutes() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <h1>Home Page</h1>,
    },
    {
      path: "/register",
      element: <Registeration />,
    },
    {
      path: "/login",
      element: <Login />,
    },
  ]);
  return <RouterProvider router={router} />;
}

export default FypRoutes;
