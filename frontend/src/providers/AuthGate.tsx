import { useAuthInit } from "@/services/auth.service";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const ready = useAuthInit();

  if (!ready) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return <>{children}</>;
}
