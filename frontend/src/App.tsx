import { RouterProvider } from "react-router-dom";
import { router } from "@/router";
import { AuthGate } from "@/providers/AuthGate";
import { QueryProvider } from "@/providers/QueryProvider";
import { ToastProvider } from "@/providers/ToastProvider";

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
