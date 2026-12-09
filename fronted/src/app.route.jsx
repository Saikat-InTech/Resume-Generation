import { createBrowserRouter } from "react-router";

import Login from "../src/features/auth/pages/login";
import Register from "../src/features/auth/pages/register";
import Protected from "../src/features/auth/components/protected"
export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path:"/",
    element:<Protected><h1>Home Page</h1></Protected>
  }
]);
