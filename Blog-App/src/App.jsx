import React from "react";
import Homepage from "./pages/Homepage";
import Addpage from "./pages/Addpage";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Editpage from "./pages/Editpage";
import singlepage from "./pages/singlepage";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Homepage />,
    },
    {
      path: "/add",
      element: <Addpage />,
    },
    {
      path: "/edit/:id",
      element: <Editpage />,
    },
    {
      path: "blog/:id",
      element: <singlepage />,
    },
  ]);
  return <RouterProvider router={router} />;
}

export default App;
