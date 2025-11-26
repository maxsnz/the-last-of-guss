import { useState } from "react";
import { useLogin } from "@/hooks/useLogin";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const login = useLogin();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      await login.mutateAsync({ username, password });
      navigate("/rounds");
    } catch {}
  }

  const isDisabled =
    login.isPending || username.trim() === "" || password.trim() === "";

  return (
    <div className="flex items-center justify-center h-screen">
      <form
        onSubmit={handleSubmit}
        className="card w-96 bg-base-100 shadow-xl p-6 space-y-4"
      >
        <h2 className="text-xl font-bold text-center">Войти</h2>

        <input
          className="input input-bordered w-full"
          placeholder="Имя пользователя"
          value={username}
          autoFocus
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          className="input input-bordered w-full"
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {login.isError && (
          <p className="text-red-500 text-sm text-center">
            {login.error instanceof Error
              ? login.error.message
              : "Ошибка входа"}
          </p>
        )}

        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={isDisabled}
        >
          {login.isPending ? (
            <span className="loading loading-spinner"></span>
          ) : (
            "Войти"
          )}
        </button>
      </form>
    </div>
  );
}
