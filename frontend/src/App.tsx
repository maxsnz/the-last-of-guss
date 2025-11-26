import { RouterProvider } from "react-router-dom";
import { router } from "@/router";
import AuthGate from "@/components/AuthGate";
import { QueryProvider } from "@/components/QueryProvider";
import { ToastProvider } from "@/components/Toast";

export default function App() {
  return (
    <QueryProvider>
      <ToastProvider>
        <AuthGate>
          <RouterProvider router={router} />
        </AuthGate>
      </ToastProvider>
    </QueryProvider>
  );
}
