import { useContext, useState } from "react";
import AuthContext from "../../context/AuthContext.jsx";

const Account = () => {
  const { user, isLoading, authError, register, login, logout } =
    useContext(AuthContext);
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError("");
    setIsSubmitting(true);

    try {
      if (mode === "register") {
        await register({ name, email, password });
      } else {
        await login({ email, password });
      }
    } catch (error) {
      setFormError(
        error.response?.data?.message || "Unable to complete your request.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    setFormError("");
    setIsSubmitting(true);
    try {
      await logout();
    } catch (error) {
      setFormError(
        error.response?.data?.message || "Unable to sign out right now.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-bg-secondary px-5 py-12 text-white">
      {isLoading ? (
        <p role="status" className="text-text-secondary">
          Checking your account...
        </p>
      ) : user ? (
        <section className="w-full max-w-lg rounded-xl border border-border bg-bg-primary p-6 sm:p-9">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-accent">
            Your STYRE account
          </p>
          <h1 className="font-adineu text-4xl uppercase">Welcome, {user.name}</h1>
          <p className="mt-4 text-text-secondary">{user.email}</p>
          {formError && (
            <p role="alert" className="mt-5 rounded border border-accent/50 bg-accent/10 p-3 text-sm text-red-200">
              {formError}
            </p>
          )}
          <button
            type="button"
            onClick={handleLogout}
            disabled={isSubmitting}
            className="mt-8 w-full rounded bg-accent px-4 py-3 text-sm font-bold uppercase tracking-wider transition hover:bg-accent-hover disabled:opacity-60"
          >
            {isSubmitting ? "Signing out..." : "Sign out"}
          </button>
        </section>
      ) : (
        <section className="w-full max-w-lg rounded-xl border border-border bg-bg-primary p-6 sm:p-9">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-accent">
            STYRE members
          </p>
          <h1 className="font-adineu text-4xl uppercase">
            {mode === "login" ? "Sign in" : "Create your account"}
          </h1>
          <p className="mt-3 text-sm text-text-secondary">
            {mode === "login"
              ? "Sign in to access your account."
              : "Join STYRE and set up your customer account."}
          </p>
          {authError && (
            <p role="alert" className="mt-5 rounded border border-accent/50 bg-accent/10 p-3 text-sm text-red-200">
              {authError}
            </p>
          )}
          {formError && (
            <p role="alert" className="mt-5 rounded border border-accent/50 bg-accent/10 p-3 text-sm text-red-200">
              {formError}
            </p>
          )}
          <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
            {mode === "register" && (
              <label className="grid gap-2 text-sm text-text-secondary">
                Name
                <input
                  type="text"
                  autoComplete="name"
                  maxLength={80}
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="rounded border border-border bg-bg-secondary px-4 py-3 text-white focus:border-accent focus:outline-none"
                />
              </label>
            )}
            <label className="grid gap-2 text-sm text-text-secondary">
              Email
              <input
                type="email"
                autoComplete="email"
                maxLength={254}
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="rounded border border-border bg-bg-secondary px-4 py-3 text-white focus:border-accent focus:outline-none"
              />
            </label>
            <label className="grid gap-2 text-sm text-text-secondary">
              Password
              <input
                type="password"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                minLength={8}
                maxLength={128}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="rounded border border-border bg-bg-secondary px-4 py-3 text-white focus:border-accent focus:outline-none"
              />
            </label>
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 rounded bg-accent px-4 py-3 text-sm font-bold uppercase tracking-wider transition hover:bg-accent-hover disabled:opacity-60"
            >
              {isSubmitting
                ? "Please wait..."
                : mode === "login"
                  ? "Sign in"
                  : "Create account"}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-text-secondary">
            {mode === "login" ? "New to STYRE?" : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={() => {
                setFormError("");
                setMode(mode === "login" ? "register" : "login");
              }}
              className="font-semibold text-white underline underline-offset-4"
            >
              {mode === "login" ? "Create an account" : "Sign in"}
            </button>
          </p>
        </section>
      )}
    </main>
  );
};

export default Account;
