import { createBrowserRouter } from "react-router-dom";
import { ProtectedRoute, PublicRoute, RootRedirect } from "@/layouts/auth";

import LoginPage from "@/pages/LoginPage";
import RoundsPage from "@/pages/RoundsPage";
import RoundPage from "@/pages/RoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootRedirect />,
  },
  {
    element: <PublicRoute />,
    children: [{ path: "/login", element: <LoginPage /> }],
  },
  {
    element: <ProtectedRoute />,
    children: [
      { path: "/rounds", element: <RoundsPage /> },
      { path: "/round/:id", element: <RoundPage /> },
    ],
  },
]);
