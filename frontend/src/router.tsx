import { createBrowserRouter } from "react-router-dom";
import ProtectedLayout from "@/layouts/ProtectedLayout";
import PublicLayout from "@/layouts/PublicLayout";

import LoginPage from "@/pages/LoginPage";
import RoundsPage from "@/pages/RoundsPage";
import RoundPage from "@/pages/RoundPage";
import IndexRedirect from "@/pages/IndexRedirect";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <IndexRedirect />,
  },
  {
    element: <PublicLayout />,
    children: [{ path: "/login", element: <LoginPage /> }],
  },
  {
    element: <ProtectedLayout />,
    children: [
      { path: "/rounds", element: <RoundsPage /> },
      { path: "/round/:id", element: <RoundPage /> },
    ],
  },
]);
