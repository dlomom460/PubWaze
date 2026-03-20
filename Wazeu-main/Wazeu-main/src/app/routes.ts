import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { Dashboard } from "./pages/Dashboard";
import { Courses } from "./pages/Courses";
import { Testing } from "./pages/Testing";
import { Reports } from "./pages/Reports";
import { LiveStreaming } from "./pages/LiveStreaming";
import { EReader } from "./pages/EReader";
import { Assignments } from "./pages/Assignments";
import { Schedule } from "./pages/Schedule";
import { Extramural } from "./pages/Extramural";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { FeeManagement } from "./pages/FeeManagement";
import { Notifications } from "./pages/Notifications";
import { Statistics } from "./pages/Statistics";

export const router = createBrowserRouter([
  {
    path: "/signup",
    Component: Signup,
  },
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "courses", Component: Courses },
      { path: "testing", Component: Testing },
      { path: "reports", Component: Reports },
      { path: "streaming", Component: LiveStreaming },
      { path: "e-reader", Component: EReader },
      { path: "assignments", Component: Assignments },
      { path: "schedule", Component: Schedule },
      { path: "extramural", Component: Extramural },
      { path: "fees", Component: FeeManagement },
      { path: "notifications", Component: Notifications },
      { path: "statistics", Component: Statistics },
    ],
  },
]);