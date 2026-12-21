import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Login from "./Components/Login.jsx";
import Dashboard from "./Components/Dashboard.jsx";
import Navbar from "./Components/Navbar.jsx";
import MySkills from "./Components/MySkills.jsx";
import ReceivedRequests from "./Components/ReceivedRequests.jsx";
import SentRequests from "./Components/SentRequests.jsx";
import MyProfile from "./Components/MyProfile.jsx";
import ExploreSkills from "./Components/ExploreSkills.jsx";
import MyRequests from "./Components/MyRequests.jsx";
import Register from "./Components/Register.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/Login",
    element: <Login />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/Navbar",
    element: <Navbar />,
  },
  {
    path: "/MySkills",
    element: <MySkills />,
  },
  {
    path: "/ReceivedRequests",
    element: <ReceivedRequests />,
  },
  {
    path: "/SentRequests",
    element: <SentRequests />,
  },
  {
    path: "/MyProfile",
    element: <MyProfile />,
  },
  {
    path: "/ExploreSkills",
    element: <ExploreSkills />,
  },
  {
    path: "/MyRequests",
    element: <MyRequests />,
  },
  {
    path: "/Register",
    element: <Register />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;