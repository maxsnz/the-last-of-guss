import { useSettingsStore } from "@/store/settings";

export default function CustomGooseCheckbox() {
  const { customGoose, setCustomGoose } = useSettingsStore();

  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={customGoose}
        onChange={(e) => setCustomGoose(e.target.checked)}
        className="checkbox checkbox-sm"
      />
      <span className="text-sm opacity-70">Custom Goose</span>
    </label>
  );
}
