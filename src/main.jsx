import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import {
  RouterProvider,
  createBrowserRouter,
  Outlet,
  useLocation,
} from "react-router-dom";
import App from "./App.jsx";
import Home from "./home.jsx";
import Appoint from "./appointment.jsx";
import Services from "./Services.jsx";
import Speciality from "./Specialityareas.jsx";
import Status from "./Status.jsx";
import Footer from "./footer.jsx";
import ServiceDetail from "./ServiceDetail.jsx";
import ErrorBoundary from "./ErrorBoundary.jsx";
import "./index.css";

function RootLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return <Outlet />;
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <App /> },
      { path: "/home", element: <Home /> },
      { path: "/appointment", element: <Appoint /> },
      { path: "/Services", element: <Services /> },
      { path: "/services/primary-care", element: <ServiceDetail slug="primary-care" /> },
      { path: "/services/dental-care", element: <ServiceDetail slug="dental-care" /> },
      {
        path: "/services/diagnostics-surgery",
        element: <ServiceDetail slug="diagnostics-surgery" />,
      },
      {
        path: "/services/telehealth-triage",
        element: <ServiceDetail slug="telehealth-triage" />,
      },
      { path: "/Specialityareas", element: <Speciality /> },
      { path: "/status", element: <Status /> },
      { path: "/footer", element: <Footer /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  </React.StrictMode>
);
