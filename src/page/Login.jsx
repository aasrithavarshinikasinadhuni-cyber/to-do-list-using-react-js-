import {
  useContext,
  useState
} from "react";

import { Navigate, useNavigate } from "react-router-dom";

import { AuthContext } from "../context/AuthContextValue";

import Inputfield from "../atom/Inputfield";
import Button from "../atom/Button";
import GoogleLoginButton from "../components/GoogleLoginButton";

import { toast } from "react-toastify";

import {
  FaEye,
  FaEyeSlash
} from "react-icons/fa";

import "../styles/login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const { login, isAuthenticated } =
    useContext(AuthContext);

  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();

    const normalizedEmail = email.trim();
    const normalizedPassword = password.trim();

    if (!normalizedEmail && !normalizedPassword) {
      toast.warning(
        "Enter both email and password"
      );
      return;
    }

    if (!normalizedEmail) {
      toast.warning("Enter the email");
      return;
    }

    if (!normalizedPassword) {
      toast.warning(
        "Enter the password"
      );
      return;
    }

    if (login(normalizedEmail, normalizedPassword)) {
      navigate("/welcome");
      toast.success("Login successfully");
      return;
    }

    toast.error("Incorrect email or password");
  }

  if (isAuthenticated) {
    return <Navigate to="/welcome" replace />;
  }

  return (
    <main className="login-page">
      <div>
        <h1 className="welcome-header">
          Welcome back
        </h1>

        <p className="login-help">
          Sign in to open your to-do list.
        </p>
      </div>

      <form
        className="login-card"
        onSubmit={handleSubmit}
      >
        <label className="login-label">
          Email

          <Inputfield
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
          />
        </label>

        <label className="login-label">
          Password

          <div className="password-container">
            <Inputfield
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Enter password"
              value={password}
              onChange={(event) =>
                setPassword(
                  event.target.value
                )
              }
              className="password-input"
            />

            <span
              className="eye-icon"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
            >
              {showPassword ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </span>
          </div>
        </label>

        <Button
          className="login-button"
          type="submit"
          text="Log In"
        />

        <div className="login-divider">
          <span>or</span>
        </div>

        <GoogleLoginButton />

        <p className="login-Help">
          Demo:{" "}
          <strong>
            student@gmail.com
          </strong>{" "}
          /{" "}
          <strong>
            todo@123
          </strong>
        </p>
      </form>
    </main>
  );
}

export default Login;