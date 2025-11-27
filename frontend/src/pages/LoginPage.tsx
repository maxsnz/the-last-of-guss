import { useLoginFlow } from "@/services/auth.service";

export default function LoginPage() {
  const { form, onSubmit, isPending, canSubmit, error, isError } =
    useLoginFlow();

  return (
    <div className="flex items-center justify-center h-screen">
      <form
        onSubmit={onSubmit}
        className="card w-96 bg-base-100 shadow-xl p-6 space-y-4"
      >
        <h2 className="text-xl font-bold text-center">Login</h2>

        <input
          {...form.register("username", { required: true })}
          className="input input-bordered w-full"
          placeholder="Username"
          autoFocus
        />

        <input
          {...form.register("password", { required: true })}
          className="input input-bordered w-full"
          type="password"
          placeholder="Password"
        />

        {isError && (
          <p className="text-red-500 text-sm text-center">
            {error instanceof Error ? error.message : "Login error"}
          </p>
        )}

        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={!canSubmit}
        >
          {isPending ? (
            <span className="loading loading-spinner"></span>
          ) : (
            "Login"
          )}
        </button>
      </form>
    </div>
  );
}
