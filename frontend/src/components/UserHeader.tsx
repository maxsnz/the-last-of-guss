import { useAuthStore } from "@/store/auth";
import CustomGooseCheckbox from "@/components/CustomGooseCheckbox";

export default function UserHeader() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="flex flex-col items-end gap-1">
      <span className="opacity-70">{user?.username}</span>
      <CustomGooseCheckbox />
    </div>
  );
}
