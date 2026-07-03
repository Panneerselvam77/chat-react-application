import { useActionState, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../../store/authSlice";
import ErrorBanner from "../../components/common/ErrorBanner";
import "./AuthPage.css";

const initialState = { error: null };

export default function AuthPage() {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // React 19 Action: handles pending state, errors, and submitted data automatically.
  async function authAction(prevState, formData) {
    const email = formData.get("email");
    const password = formData.get("password");
    const username = formData.get("username");

    try {
      const action =
        mode === "login"
          ? loginUser({ email, password })
          : registerUser({ username, email, password });

      const result = await dispatch(action).unwrap();
      navigate("/");
      return { error: null };
    } catch (err) {
      return { error: typeof err === "string" ? err : "Something went wrong" };
    }
  }

  const [state, formAction, isPending] = useActionState(
    authAction,
    initialState,
  );

  return (
    <main className="auth-page">
      <section className="auth-card">
        <header>
          <h1>Chatter Box</h1>
          <p>{mode === "login" ? "Welcome back" : "Create your account"}</p>
        </header>

        {state.error && <ErrorBanner message={state.error} />}

        <form action={formAction} className="auth-form">
          {mode === "register" && (
            <label>
              Username
              <input type="text" name="username" required minLength={3} />
            </label>
          )}
          <label>
            Email
            <input type="email" name="email" required />
          </label>
          <label>
            Password
            <input type="password" name="password" required minLength={6} />
          </label>

          <button type="submit" disabled={isPending} className="auth-submit">
            {isPending
              ? "Please wait…"
              : mode === "login"
                ? "Log In"
                : "Register"}
          </button>
        </form>

        <button
          type="button"
          className="auth-toggle"
          onClick={() => setMode(mode === "login" ? "register" : "login")}
        >
          {mode === "login"
            ? "Need an account? Register"
            : "Already have an account? Log In"}
        </button>
      </section>
    </main>
  );
}
