import { createBrowserRouter } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import AllCourse from "./pages/AllCourses"
import Ai from "./pages/Ai";
import Web from "./pages/Web";

const routes = createBrowserRouter([
  {
    path: "*",
    element: <h>404 Page Not Found</h>,
  },
  {
    path: "/",
    element: <Layout/>,
    children: [
      {
        index: true,
        element: <Home/>,
      },
      {
        path: "/about",
        element: <About/>,
      },
      {
        path: "/course",
        element: <AllCourse />,
        children: [
          {
            path: "ai",
            element: <Ai />,
          },
          {
            path: "web",
            element: <Web />,
          },
        ],
      },
    ],
  },
]);

export default routes;
